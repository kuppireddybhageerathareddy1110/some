import React, { useState } from 'react';

const InputForm = ({ fetchSentiments }) => {
    const [text, setText] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        await fetch('/api/sentiments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text }),
        });
        setText('');
        fetchSentiments();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="text" 
                value={text} 
                onChange={(e) => setText(e.target.value)} 
                placeholder="Enter text for sentiment analysis" 
                required 
            />
            <button type="submit">Analyze</button>
        </form>
    );
};

export default InputForm;
