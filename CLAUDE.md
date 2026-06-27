# CLAUDE.md - text_summarizer (Flask NLP Summarizer)

This is a lightweight NLP Text Summarizer application. It runs as a Flask web application, leveraging SpaCy for sentence parsing and frequency-based ranking to summarize long text documents.

## Tech Stack & Architecture
- **Web Framework**: Python Flask (single-file app in `app.py`)
- **Natural Language Processing**: SpaCy (`en_core_web_sm` model)
- **UI Views**: Jinja2 HTML Template (`templates/index.html`)

---

## Quick Start Commands

### 1. Pre-requisites & Model Download
Before running the application, make sure SpaCy and its English model are installed:
```bash
# Install Flask and SpaCy
pip install flask spacy

# Download the small English language model
python -m spacy download en_core_web_sm
```

### 2. Run the Web Application
```bash
# Start Flask local server
python app.py
```
- Open `http://127.0.0.1:5000` in your browser.

---

## Summarization Logic
1. **Sentence Parsing**: Uses SpaCy pipeline to tokenize and split the input text into a list of sentences.
2. **Frequency Counting**: Builds a word frequency mapping of non-punctuation, non-stopword tokens.
3. **Sentence Scoring**: Sums the frequencies of each word contained in a sentence to calculate its rank.
4. **Summary Generation**: Selects and displays the top 3 highest-ranking sentences in their original order.

## Code Guidelines & Conventions
- **Single File Design**: The application logic (including routes, pre-processing, frequency counting, and ranking) is consolidated inside `app.py`.
- **Formatting**: Standard PEP-8 Python style. Keep template logic lightweight and rely on Flask's rendering context for HTML feedback.
