from pathlib import Path

from fastapi import FastAPI, Form, Query, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import uuid
import os

from .converter import compile_latex_pdf, convert_latex
from .collaboration import ConnectionManager

app = FastAPI(title="TeXFlow API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).resolve().parent.parent
UPLOAD_DIR = BASE_DIR / "uploads"
OUTPUT_DIR = BASE_DIR / "outputs"

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)

collaboration_manager = ConnectionManager()


# ----------------------------
# LaTeX Templates
# ----------------------------
TEMPLATES = [
    {
        "id": "article",
        "name": "Article",
        "description": "Standard academic article with sections, abstract, and references.",
        "icon": "DOC",
        "code": r"""\documentclass[12pt]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{amsmath, amssymb}
\usepackage{graphicx}
\usepackage{hyperref}
\usepackage[margin=1in]{geometry}

\title{Your Article Title}
\author{Your Name}
\date{\today}

\begin{document}

\maketitle

\begin{abstract}
Write your abstract here. This is a brief summary of the main findings and contributions of your paper.
\end{abstract}

\section{Introduction}
Begin your introduction here. Describe the problem, motivation, and objectives of your work.

\section{Methodology}
Describe your approach and methods.

\subsection{Data Collection}
Explain how data was gathered.

\subsection{Analysis}
Detail your analytical approach.

\section{Results}
Present your findings.

The quadratic formula is given by:
\begin{equation}
    x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
\end{equation}

\section{Discussion}
Interpret and discuss the significance of your results.

\section{Conclusion}
Summarize the key findings and suggest future directions.

\begin{thebibliography}{9}
\bibitem{ref1}
Author, A. (2024). \textit{Title of the Paper}. Journal Name, 1(1), 1--10.
\end{thebibliography}

\end{document}"""
    },
    {
        "id": "report",
        "name": "Technical Report",
        "description": "Professional report with table of contents and chapters.",
        "icon": "RPT",
        "code": r"""\documentclass[12pt]{report}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{amsmath, amssymb}
\usepackage{graphicx}
\usepackage{hyperref}
\usepackage[margin=1in]{geometry}
\usepackage{fancyhdr}

\pagestyle{fancy}
\fancyhf{}
\rhead{Technical Report}
\lhead{Your Organization}
\rfoot{Page \thepage}

\title{Technical Report Title}
\author{Your Name \\ Your Organization}
\date{\today}

\begin{document}

\maketitle

\tableofcontents
\newpage

\chapter{Introduction}
Provide the background and objectives of this technical report.

\section{Problem Statement}
Define the problem clearly.

\section{Scope}
Outline the scope and limitations.

\chapter{Literature Review}
Review relevant prior work and establish context.

\chapter{Methodology}
Detail your technical approach.

\section{System Architecture}
Describe the overall system design.

\section{Implementation Details}
Provide specifics of the implementation.

\chapter{Results and Analysis}
Present data, analysis, and findings.

\chapter{Conclusions and Future Work}
Summarize results and propose next steps.

\end{document}"""
    },
    {
        "id": "beamer",
        "name": "Presentation (Beamer)",
        "description": "Professional slide presentation with the Madrid theme.",
        "icon": "SLD",
        "code": r"""\documentclass{beamer}
\usetheme{Madrid}
\usecolortheme{seahorse}
\usepackage[utf8]{inputenc}
\usepackage{amsmath, amssymb}
\usepackage{graphicx}

\title{Presentation Title}
\subtitle{A Subtitle for Context}
\author{Your Name}
\institute{Your University / Organization}
\date{\today}

\begin{document}

\begin{frame}
    \titlepage
\end{frame}

\begin{frame}{Outline}
    \tableofcontents
\end{frame}

\section{Introduction}

\begin{frame}{Introduction}
    \begin{itemize}
        \item First point about the topic
        \item Second important point
        \item Third key insight
    \end{itemize}
\end{frame}

\section{Main Content}

\begin{frame}{Key Concepts}
    \begin{block}{Definition}
        A formal definition or key concept goes here.
    \end{block}

    \begin{alertblock}{Important}
        Critical information the audience should remember.
    \end{alertblock}

    \begin{exampleblock}{Example}
        An illustrative example to clarify the concept.
    \end{exampleblock}
\end{frame}

\begin{frame}{Mathematics}
    The Euler's identity:
    \begin{equation}
        e^{i\pi} + 1 = 0
    \end{equation}

    A matrix example:
    \begin{equation}
        A = \begin{pmatrix}
            a_{11} & a_{12} \\
            a_{21} & a_{22}
        \end{pmatrix}
    \end{equation}
\end{frame}

\section{Conclusion}

\begin{frame}{Conclusion}
    \begin{enumerate}
        \item Summary of main findings
        \item Implications and impact
        \item Future research directions
    \end{enumerate}

    \vspace{1em}
    \centering
    \textbf{Thank you! Questions?}
\end{frame}

\end{document}"""
    },
    {
        "id": "letter",
        "name": "Formal Letter",
        "description": "Professional letter format with proper addressing.",
        "icon": "LTR",
        "code": r"""\documentclass[12pt]{letter}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=1in]{geometry}

\signature{Your Name}
\address{Your Street Address \\ City, State ZIP \\ Country}

\begin{document}

\begin{letter}{Recipient Name \\ Organization \\ Street Address \\ City, State ZIP}

\opening{Dear Sir/Madam,}

I am writing to express my interest in the position of [Job Title] as advertised on [Source]. With my background in [Field], I believe I would be a strong candidate for this role.

In my current position at [Company], I have developed expertise in [relevant skills]. My key accomplishments include:

\begin{itemize}
    \item Successfully led a team of [number] to deliver [project]
    \item Improved [metric] by [percentage] through [method]
    \item Received [award/recognition] for outstanding performance
\end{itemize}

I am particularly drawn to your organization because of [reasons]. I am confident that my skills and experience would enable me to contribute effectively to your team.

I would welcome the opportunity to discuss my qualifications further. Thank you for considering my application.

\closing{Sincerely,}

\encl{Resume \\ Portfolio}

\end{letter}

\end{document}"""
    },
    {
        "id": "resume",
        "name": "Resume / CV",
        "description": "Clean professional resume with structured sections.",
        "icon": "CV",
        "code": r"""\documentclass[11pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=0.75in]{geometry}
\usepackage{enumitem}
\usepackage{hyperref}
\usepackage{titlesec}

\titleformat{\section}{\large\bfseries\uppercase}{}{0em}{}[\titlerule]
\titlespacing{\section}{0pt}{12pt}{6pt}

\pagestyle{empty}

\begin{document}

\begin{center}
    {\LARGE\textbf{Your Full Name}} \\[4pt]
    City, State $\cdot$ (555) 123-4567 $\cdot$
    \href{mailto:email@example.com}{email@example.com} $\cdot$
    \href{https://linkedin.com/in/yourprofile}{LinkedIn} $\cdot$
    \href{https://github.com/yourusername}{GitHub}
\end{center}

\section{Education}
\textbf{University Name} \hfill City, State \\
\textit{Bachelor of Science in Computer Science} \hfill Aug 2020 -- May 2024 \\
GPA: 3.8/4.0

\section{Experience}
\textbf{Software Engineer Intern} \hfill Jun 2023 -- Aug 2023 \\
\textit{Company Name} \hfill City, State
\begin{itemize}[nosep, leftmargin=*]
    \item Developed RESTful APIs serving 10,000+ daily requests using Python and FastAPI
    \item Implemented automated testing pipeline reducing bug detection time by 40\%
    \item Collaborated with cross-functional teams to deliver features on schedule
\end{itemize}

\textbf{Research Assistant} \hfill Jan 2023 -- May 2023 \\
\textit{University Lab Name} \hfill City, State
\begin{itemize}[nosep, leftmargin=*]
    \item Conducted research on machine learning algorithms for natural language processing
    \item Published findings in conference proceedings
\end{itemize}

\section{Projects}
\textbf{Project Name} $|$ \textit{Python, React, Docker} \hfill 2023
\begin{itemize}[nosep, leftmargin=*]
    \item Built a full-stack web application with 500+ active users
    \item Implemented CI/CD pipeline using GitHub Actions
\end{itemize}

\section{Skills}
\textbf{Languages:} Python, JavaScript, Java, C++, SQL \\
\textbf{Frameworks:} React, FastAPI, Django, Node.js \\
\textbf{Tools:} Git, Docker, AWS, PostgreSQL, MongoDB

\end{document}"""
    },
    {
        "id": "math",
        "name": "Math Homework",
        "description": "Template for mathematical proofs and problem sets.",
        "icon": "MTH",
        "code": r"""\documentclass[12pt]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{amsmath, amssymb, amsthm}
\usepackage[margin=1in]{geometry}
\usepackage{enumitem}

\newtheorem{theorem}{Theorem}[section]
\newtheorem{lemma}[theorem]{Lemma}
\newtheorem{corollary}[theorem]{Corollary}
\newtheorem{definition}{Definition}[section]

\title{Math Homework -- Assignment 1}
\author{Your Name \\ Course: MATH 301}
\date{\today}

\begin{document}

\maketitle

\section{Problem 1}

\begin{theorem}
For all $n \in \mathbb{N}$, the sum of the first $n$ natural numbers is:
$$\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$$
\end{theorem}

\begin{proof}
We prove this by mathematical induction.

\textbf{Base case:} For $n = 1$:
$$\sum_{k=1}^{1} k = 1 = \frac{1 \cdot 2}{2} \checkmark$$

\textbf{Inductive step:} Assume the formula holds for some $n = m$, i.e.,
$$\sum_{k=1}^{m} k = \frac{m(m+1)}{2}$$

For $n = m + 1$:
\begin{align}
    \sum_{k=1}^{m+1} k &= \sum_{k=1}^{m} k + (m+1) \\
    &= \frac{m(m+1)}{2} + (m+1) \\
    &= \frac{m(m+1) + 2(m+1)}{2} \\
    &= \frac{(m+1)(m+2)}{2}
\end{align}

This matches the formula for $n = m+1$. By induction, the theorem holds for all $n \in \mathbb{N}$.
\end{proof}

\section{Problem 2}

\begin{definition}
A function $f: \mathbb{R} \to \mathbb{R}$ is \textbf{continuous} at a point $c$ if:
$$\lim_{x \to c} f(x) = f(c)$$
\end{definition}

Determine whether the following function is continuous at $x = 0$:
$$f(x) = \begin{cases} x \sin\left(\frac{1}{x}\right) & \text{if } x \neq 0 \\ 0 & \text{if } x = 0 \end{cases}$$

\textbf{Solution:} Since $|\sin(1/x)| \leq 1$ for all $x \neq 0$, we have:
$$|f(x)| = |x \sin(1/x)| \leq |x|$$

By the Squeeze Theorem, $\lim_{x \to 0} f(x) = 0 = f(0)$. Therefore $f$ is continuous at $x = 0$. $\qed$

\end{document}"""
    }
]


@app.get("/")
def root():
    return {"message": "TeXFlow running", "status": "ok"}


# ----------------------------
# TEMPLATES
# ----------------------------
@app.get("/templates")
def get_templates():
    """Return available LaTeX templates."""
    summary = [{"id": t["id"], "name": t["name"], "description": t["description"], "icon": t["icon"]} for t in TEMPLATES]
    return JSONResponse(content=summary)


@app.get("/templates/{template_id}")
def get_template(template_id: str):
    """Return the full code for a specific template."""
    for t in TEMPLATES:
        if t["id"] == template_id:
            return JSONResponse(content={"id": t["id"], "name": t["name"], "code": t["code"]})
    return JSONResponse(status_code=404, content={"error": "Template not found"})


# ----------------------------
# PDF PREVIEW
# ----------------------------
@app.post("/preview")
async def preview(latex_code: str = Form(...)):

    if not latex_code or "\\begin{document}" not in latex_code:
        return JSONResponse(
            status_code=400,
            content={"error": "Invalid LaTeX: missing \\begin{document}"}
        )

    uid = str(uuid.uuid4())
    tex_path = UPLOAD_DIR / f"{uid}.tex"
    pdf_path = OUTPUT_DIR / f"{uid}.pdf"

    with open(tex_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(latex_code.replace("\r\n", "\n"))

    success, error, logs = compile_latex_pdf(tex_path, pdf_path)

    if not success:
        return JSONResponse(
            status_code=422,
            content={"error": error, "logs": logs}
        )

    return FileResponse(str(pdf_path), media_type="application/pdf")


# ----------------------------
# CONVERT (PDF / DOCX)
# ----------------------------
@app.post("/convert")
async def convert(
    latex_code: str = Form(...),
    format: str = Form(...)
):
    if not latex_code or "\\begin{document}" not in latex_code:
        return JSONResponse(
            status_code=400,
            content={"error": "Invalid LaTeX: missing \\begin{document}"}
        )

    normalized_format = format.lower().strip()

    if normalized_format not in ["pdf", "docx"]:
        return JSONResponse(
            status_code=400,
            content={"error": f"Unsupported format: {format}. Use 'pdf' or 'docx'."}
        )

    uid = str(uuid.uuid4())
    tex_path = UPLOAD_DIR / f"{uid}.tex"
    output_path = OUTPUT_DIR / f"{uid}.{normalized_format}"

    with open(tex_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(latex_code.replace("\r\n", "\n"))

    success, error = convert_latex(tex_path, output_path, normalized_format)

    if not success:
        return JSONResponse(
            status_code=500,
            content={"error": error or "Conversion failed"}
        )

    media_type = "application/pdf" if normalized_format == "pdf" else "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    return FileResponse(str(output_path), media_type=media_type, filename=f"document.{normalized_format}")


@app.websocket("/ws/collaboration")
async def collaboration_socket(
    websocket: WebSocket,
    room_id: str = Query("default"),
    user_id: str | None = Query(None),
):
    user_id = user_id or str(uuid.uuid4())
    await collaboration_manager.connect(websocket, room_id, user_id)
    await websocket.send_json({"type": "connected", "roomId": room_id, "userId": user_id})

    try:
        while True:
            message = await websocket.receive_json()
            await collaboration_manager.broadcast(
                room_id,
                user_id,
                {
                    "type": message.get("type", "update"),
                    "userId": user_id,
                    "payload": message.get("payload", message),
                },
            )
    except WebSocketDisconnect:
        collaboration_manager.disconnect(room_id, user_id)
