import os
import re
import shutil
import subprocess

import pypandoc


def find_pdflatex():
    """Auto-detect pdflatex on the system."""
    path = shutil.which("pdflatex")
    if path:
        return path
    # Common Windows MiKTeX locations
    common_paths = [
        r"C:\miktex\miktex\bin\x64\pdflatex.exe",
        r"C:\Program Files\MiKTeX\miktex\bin\x64\pdflatex.exe",
        r"C:\Program Files (x86)\MiKTeX\miktex\bin\x64\pdflatex.exe",
        os.path.expanduser(r"~\AppData\Local\Programs\MiKTeX\miktex\bin\x64\pdflatex.exe"),
    ]
    for p in common_paths:
        if os.path.isfile(p):
            return p
    return None


PDFLATEX = find_pdflatex()


def parse_latex_log(log_text):
    """Parse pdflatex log output into structured error/warning messages."""
    errors = []
    warnings = []

    # Match errors like: ! LaTeX Error: ...  or  ! Undefined control sequence.
    error_pattern = re.compile(r'^!\s+(.+)', re.MULTILINE)
    # Match line references like: l.42 ...
    line_pattern = re.compile(r'^l\.(\d+)\s*(.*)', re.MULTILINE)
    # Match warnings
    warning_pattern = re.compile(r'LaTeX Warning:\s*(.+)', re.MULTILINE)

    for match in error_pattern.finditer(log_text):
        error_msg = match.group(1).strip()
        # Try to find the associated line number
        line_match = line_pattern.search(log_text, match.end())
        line_num = int(line_match.group(1)) if line_match else None
        errors.append({
            "type": "error",
            "message": error_msg,
            "line": line_num
        })

    for match in warning_pattern.finditer(log_text):
        warnings.append({
            "type": "warning",
            "message": match.group(1).strip(),
            "line": None
        })

    return errors, warnings


def cleanup_temp_files(base_path):
    """Remove temporary LaTeX files (.aux, .log, .out, .toc, etc.)."""
    base = os.path.splitext(base_path)[0]
    for ext in [".aux", ".log", ".out", ".toc", ".lof", ".lot", ".fls", ".fdb_latexmk", ".synctex.gz"]:
        path = base + ext
        if os.path.exists(path):
            try:
                os.remove(path)
            except OSError:
                pass


def compile_latex_pdf(input_path, output_path):
    """Compile a .tex file to PDF using pdflatex."""
    if not PDFLATEX:
        return False, "pdflatex not found. Please install MiKTeX or TeX Live.", []

    try:
        output_dir = os.path.dirname(os.path.abspath(output_path))
        os.makedirs(output_dir, exist_ok=True)

        input_abs = os.path.abspath(input_path)
        input_dir = os.path.dirname(input_abs)

        result = subprocess.run(
            [
                PDFLATEX,
                "-interaction=nonstopmode",
                "-halt-on-error",
                "-output-directory", input_dir,
                input_abs,
            ],
            capture_output=True,
            text=True,
            timeout=30
        )

        log_text = result.stdout + "\n" + result.stderr
        errors, warnings = parse_latex_log(log_text)
        log_entries = errors + warnings

        generated_pdf = os.path.splitext(input_abs)[0] + ".pdf"

        if result.returncode != 0:
            error_summary = "; ".join([e["message"] for e in errors]) if errors else "Compilation failed"
            cleanup_temp_files(input_abs)
            return False, error_summary, log_entries

        if os.path.exists(generated_pdf):
            if os.path.abspath(generated_pdf) != os.path.abspath(output_path):
                shutil.move(generated_pdf, output_path)
        else:
            cleanup_temp_files(input_abs)
            return False, "PDF was not generated", log_entries

        cleanup_temp_files(input_abs)
        return True, None, log_entries

    except subprocess.TimeoutExpired:
        return False, "Compilation timed out (30s limit)", []
    except Exception as e:
        return False, str(e), []


def convert_latex_to_docx(input_path, output_path):
    """Convert a .tex file to DOCX using pypandoc."""
    try:
        try:
            pypandoc.get_pandoc_version()
        except OSError:
            return False, "Pandoc not found. Please install Pandoc to export DOCX files."

        pypandoc.convert_file(
            str(input_path),
            "docx",
            format="latex",
            outputfile=str(output_path),
            extra_args=["--from=latex", "--to=docx"],
        )

        if not os.path.exists(output_path):
            return False, "DOCX file was not generated"

        return True, None

    except Exception as e:
        return False, str(e)


def convert_latex(input_path, output_path, fmt):
    """Route conversion to the appropriate handler."""
    if fmt == "pdf":
        success, error, _logs = compile_latex_pdf(input_path, output_path)
        return success, error
    if fmt == "docx":
        return convert_latex_to_docx(input_path, output_path)
    return False, f"Unsupported format: {fmt}"
