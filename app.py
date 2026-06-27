from flask import Flask, request, render_template
import spacy
from collections import Counter
from string import punctuation

app = Flask(__name__)
nlp = spacy.load("en_core_web_sm")

def summarize_text(text, num_sentences=3):
    doc = nlp(text)
    sentences = [sent.text.strip() for sent in doc.sents]
    if not sentences:
        return "No sentences found in the input text."
    
    words = [token.text.lower() for token in doc if token.text not in punctuation and not token.is_stop]
    word_freq = Counter(words)
    
    sentence_scores = {}
    for sent in doc.sents:
        for word in sent:
            if word.text.lower() in word_freq:
                sentence_scores[sent.text.strip()] = sentence_scores.get(sent.text.strip(), 0) + word_freq[word.text.lower()]
    
    summary_sentences = sorted(sentence_scores, key=sentence_scores.get, reverse=True)[:num_sentences]
    summary = " ".join(summary_sentences)
    return summary if summary else "Unable to generate summary."

@app.route("/", methods=["GET", "POST"])
def index():
    summary = ""
    if request.method == "POST":
        text = request.form.get("text")
        if text:
            summary = summarize_text(text)
    return render_template("index.html", summary=summary)

if __name__ == "__main__":
    app.run(debug=True)