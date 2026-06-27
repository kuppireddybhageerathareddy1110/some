import React from 'react';

const sentimentEmojis = {
    Positive: '😊',
    Negative: '😞',
    Neutral: '😐',
};

const Results = ({ sentiments, onDelete, onClear }) => {
    return (
        <div>
            <h2>Sentiment Results</h2>
            <ul>
                {sentiments.map((sentiment) => (
                    <li key={sentiment.id}>
                        {sentiment.text} - {sentiment.sentiment} (Score: {sentiment.score.toFixed(4)}) {sentimentEmojis[sentiment.sentiment]}
                        <button onClick={() => onDelete(sentiment.id)}>Delete</button>
                    </li>
                ))}
            </ul>
            <button onClick={onClear}>Clear All</button>
        </div>
    );
};

export default Results;
