// src/App.js
import React, { useState } from 'react';

function App() {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);

    const analyzeSentiment = async () => {
        const response = await fetch('http://127.0.0.1:5000/api/sentiment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text }),
        });

        const data = await response.json();
        setResult(data);
    };

    return (
        <div>
            <h1>Sentiment Analysis App</h1>
            <textarea value={text} onChange={(e) => setText(e.target.value)} />
            <button onClick={analyzeSentiment}>Analyze Sentiment</button>
            {result && <div>Sentiment: {result[0].label}, Score: {result[0].score}</div>}
        </div>
    );
}

export default App;
