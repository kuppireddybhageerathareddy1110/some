import streamlit as st
import numpy as np
import torch
import cv2
import sys
import os

# ------------------------------------------------
# Make sure src folder is visible
# ------------------------------------------------
sys.path.append(os.path.join(os.path.dirname(__file__), "src"))

# --------- IMPORT YOUR MODEL ----------
from hybrid_model import HybridBiomassModel

@st.cache_resource
def load_model():
    m = HybridBiomassModel()
    m.load_state_dict(torch.load("hybrid_best_v2.pth", map_location="cpu"))
    m.eval()
    return m

model = load_model()

st.title("🌾 UAV Image → Biomass Prediction")

# --------- IMAGE UPLOAD ----------
img_file = st.file_uploader(
    "Upload Multispectral Image (R, G, B, NIR)",
    type=["png", "jpg", "tif", "tiff"]
)

# ---------- HELPERS ----------
def normalize_for_display(rgb):
    rgb = rgb.astype(np.float32)
    return (rgb - rgb.min()) / (rgb.max() - rgb.min() + 1e-6)

def compute_indices(img):
    img = img.astype(np.float32)

    R = img[:, :, 0]
    G = img[:, :, 1]
    B = img[:, :, 2]
    NIR = img[:, :, 3]

    ndvi  = (NIR - R) / (NIR + R + 1e-6)
    gndvi = (NIR - G) / (NIR + G + 1e-6)
    savi  = 1.5 * (NIR - R) / (NIR + R + 0.5 + 1e-6)

    evi = 2.5 * (NIR - R) / (NIR + 6*R - 7.5*B + 1 + 1e-6)
    evi = np.clip(evi, -1, 1)

    return ndvi.mean(), evi.mean(), savi.mean(), gndvi.mean()

# ---------- MAIN ----------
if img_file:
    file_bytes = np.asarray(bytearray(img_file.read()), dtype=np.uint8)
    img = cv2.imdecode(file_bytes, cv2.IMREAD_UNCHANGED)

    if img is None:
        st.error("Unable to read image.")
        st.stop()

    elif len(img.shape) == 3 and img.shape[2] == 3:
        st.warning("RGB image detected. Approximating NIR for demo.")

        R = img[:, :, 0].astype(np.float32)
        G = img[:, :, 1].astype(np.float32)
        B = img[:, :, 2].astype(np.float32)

        NIR = (R + G) / 2
        img = np.stack([R, G, B, NIR], axis=2)

        rgb = normalize_for_display(img[:, :, :3])
        st.image(rgb, caption="RGB Preview (Demo NIR)")

    elif len(img.shape) < 3 or img.shape[2] < 4:
        st.error("Image must have 4 bands: R, G, B, NIR")
        st.stop()

    else:
        rgb = normalize_for_display(img[:, :, :3])
        st.image(rgb, caption="RGB Preview")

    # ---- FEATURE EXTRACTION ----
    ndvi, evi, savi, gndvi = compute_indices(img)

    st.subheader("Extracted Vegetation Indices")
    st.write(f"NDVI: {ndvi:.3f}")
    st.write(f"EVI: {evi:.3f}")
    st.write(f"SAVI: {savi:.3f}")
    st.write(f"GNDVI: {gndvi:.3f}")

    # ---- PREDICTION ----
    if st.button("Predict Biomass"):
        tab = torch.tensor([[ndvi, evi, savi, gndvi]], dtype=torch.float32)

        # dummy image for CNN branch
        dummy_img = torch.zeros((1, 3, 224, 224), dtype=torch.float32)

        with torch.no_grad():
            y = model(dummy_img, tab).cpu().numpy().flatten()

        st.success("Prediction Complete")
        st.metric("Dry Green", round(float(y[0]), 2))
        st.metric("Dry Dead", round(float(y[1]), 2))
        st.metric("Dry Clover", round(float(y[2]), 2))
        st.metric("GDM", round(float(y[3]), 2))
