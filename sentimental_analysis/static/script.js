document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('sentiment-form');
    const reviewInput = document.getElementById('review');
    const resultContainer = document.getElementById('result-container');
    const resultDiv = document.getElementById('result');
    const errorMessage = document.getElementById('error-message');
    const newAnalysisBtn = document.getElementById('new-analysis');

    // Validate and submit the form using AJAX
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const review = reviewInput.value.trim();
        if (review.length === 0) {
            errorMessage.style.display = 'block';  // Show error message if input is empty
            return;
        }
        errorMessage.style.display = 'none';  // Hide error message if input is valid
        
        // Send AJAX request to backend
        fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ review: review })
        })
        .then(response => response.json())
        .then(data => {
            resultDiv.innerHTML = `
                <p>Review: "${data.review}"</p>
                <ul>
                    <li>CNN Prediction: ${data.predictions.CNN}</li>
                    <li>RNN Prediction: ${data.predictions.RNN}</li>
                    <li>Random Forest Prediction: ${data.predictions['Random Forest']}</li>
                </ul>
            `;
            resultContainer.style.display = 'block';  // Show result
            form.style.display = 'none';  // Hide form
        })
        .catch(error => {
            console.error('Error:', error);
            alert('An error occurred while analyzing the sentiment.');
        });
    });

    // Handle new analysis button click
    newAnalysisBtn.addEventListener('click', () => {
        form.reset();
        resultContainer.style.display = 'none';
        form.style.display = 'block';
    });
});
