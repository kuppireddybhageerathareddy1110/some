import React from 'react';
import { Pie } from 'react-chartjs-2';

const SentimentChart = ({ sentiments }) => {
    const positiveCount = sentiments.filter(s => s.sentiment === 'Positive').length;
    const negativeCount = sentiments.filter(s => s.sentiment === 'Negative').length;
    const neutralCount = sentiments.filter(s => s.sentiment === 'Neutral').length;

    const data = {
        labels: ['Positive', 'Negative', 'Neutral'],
        datasets: [{
            data: [positiveCount, negativeCount, neutralCount],
            backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56'],
        }]
    };

    return (
        <div>
            <h2>Sentiment Distribution</h2>
            <Pie data={data} />
            <h3>Sentiment Emojis</h3>
            <div style={{ fontSize: '2em' }}>
                {positiveCount > 0 && '😊 '} 
                {negativeCount > 0 && '😞 '} 
                {neutralCount > 0 && '😐 '}
            </div>
        </div>
    );
};

export default SentimentChart;
