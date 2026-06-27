const API_BASE = "http://127.0.0.1:8001";

const samplePatient = {
  age: 68,
  sex: "Male",
  chest_pain: "Atypical Angina",
  resting_ecg: "Normal",
  exercise_angina: "Yes",
  st_slope: "Downsloping",
  restingbp_final: 170,
  chol_final: 340,
  maxhr_final: 105,
  oldpeak: 0.5,
  fasting_bs: "No",
};

const form = document.getElementById("heartForm");
const loadSampleBtn = document.getElementById("loadSampleBtn");
const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");
let globalPlotsLoaded = false;
let globalPlotsLoading = false;

function setStatus(message, kind = "pending") {
  const status = document.getElementById("apiStatus");
  status.textContent = message;
  status.className = `status-pill status-${kind}`;
}

function readPayload() {
  return {
    age: parseFloat(document.getElementById("age").value),
    sex: document.getElementById("sex").value,
    chest_pain: document.getElementById("chest_pain").value,
    resting_ecg: document.getElementById("resting_ecg").value,
    exercise_angina: document.getElementById("exercise_angina").value,
    st_slope: document.getElementById("st_slope").value,
    restingbp_final: parseFloat(document.getElementById("restingbp_final").value),
    chol_final: parseFloat(document.getElementById("chol_final").value),
    maxhr_final: parseFloat(document.getElementById("maxhr_final").value),
    oldpeak: parseFloat(document.getElementById("oldpeak").value),
    fasting_bs: document.getElementById("fasting_bs").value,
  };
}

function populateForm(values) {
  for (const [key, value] of Object.entries(values)) {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  }
}

function renderFactorList(elementId, items) {
  const list = document.getElementById(elementId);
  list.innerHTML = "";
  if (!items || items.length === 0) {
    list.innerHTML = "<li>No strong factors surfaced.</li>";
    return;
  }
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function applyRiskState(probability, prediction, riskLevel, confidence) {
  const card = document.getElementById("riskCard");
  const icon = document.getElementById("riskIcon");
  const label = document.getElementById("riskLevel");
  const predictionLabel = document.getElementById("predictionLabel");
  const probabilityValue = document.getElementById("probabilityValue");
  const confidenceValue = document.getElementById("confidenceInterval");
  const gauge = document.getElementById("riskGauge");

  const percent = Math.max(0, Math.min(100, probability * 100));
  probabilityValue.textContent = `${percent.toFixed(1)}%`;
  predictionLabel.textContent = prediction;
  label.textContent = `${riskLevel} Risk`;
  confidenceValue.textContent = `95% CI: ${(confidence.lower * 100).toFixed(1)}% - ${(confidence.upper * 100).toFixed(1)}%`;
  gauge.style.width = `${percent}%`;

  card.classList.remove("risk-low", "risk-medium", "risk-high");
  if (riskLevel === "HIGH") {
    card.classList.add("risk-high");
    icon.textContent = "🔴";
  } else if (riskLevel === "MEDIUM") {
    card.classList.add("risk-medium");
    icon.textContent = "🟡";
  } else {
    card.classList.add("risk-low");
    icon.textContent = "🟢";
  }
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    let detail = `${response.status} ${response.statusText}`;
    try {
      const payload = await response.json();
      detail = payload.detail || detail;
    } catch (error) {
      // Ignore JSON parse failure for non-JSON errors.
    }
    throw new Error(detail);
  }
  return response.json();
}

async function checkApiHealth() {
  try {
    const health = await fetchJson(`${API_BASE}/health`);
    setStatus(`${health.model_name} ready`, "ok");
  } catch (error) {
    setStatus("API offline", "error");
    formMessage.textContent = `Cannot reach API at ${API_BASE}: ${error.message}`;
  }
}

async function loadGlobalPlots() {
  globalPlotsLoading = true;
  const [summary, importance] = await Promise.all([
    fetchJson(`${API_BASE}/explain/summary`),
    fetchJson(`${API_BASE}/explain/importance`),
  ]);
  document.getElementById("summaryPlot").src = `data:image/png;base64,${summary.plot}`;
  document.getElementById("importancePlot").src = `data:image/png;base64,${importance.plot}`;
  globalPlotsLoaded = true;
  globalPlotsLoading = false;
}

function ensureGlobalPlots() {
  if (globalPlotsLoaded || globalPlotsLoading) {
    return;
  }
  loadGlobalPlots().catch((error) => {
    globalPlotsLoading = false;
    formMessage.textContent = `Could not load explanation plots: ${error.message}`;
  });
}

async function runPrediction(payload) {
  const prediction = await fetchJson(`${API_BASE}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const waterfall = await fetchJson(`${API_BASE}/explain/waterfall`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  applyRiskState(
    prediction.probability,
    prediction.prediction,
    prediction.risk_level,
    prediction.confidence_interval,
  );
  renderFactorList("riskFactors", prediction.risk_factors);
  renderFactorList("protectiveFactors", prediction.protective_factors);
  document.getElementById("waterfallPlot").src = `data:image/png;base64,${waterfall.plot}`;
}

loadSampleBtn.addEventListener("click", () => {
  populateForm(samplePatient);
  formMessage.textContent = "Loaded sample high-risk patient.";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitBtn.disabled = true;
  formMessage.textContent = "Running analysis...";

  try {
    const payload = readPayload();
    await runPrediction(payload);
    formMessage.textContent = "Analysis completed successfully.";
    ensureGlobalPlots();
  } catch (error) {
    formMessage.textContent = `Analysis failed: ${error.message}`;
  } finally {
    submitBtn.disabled = false;
  }
});

populateForm(samplePatient);
checkApiHealth();
