document.addEventListener('DOMContentLoaded', () => {
    const checkButton = document.getElementById('check-button');
    const urlListInput = document.getElementById('url-list');
    const resultsDiv = document.getElementById('results');

    checkButton.addEventListener('click', () => {
        const urls = urlListInput.value.split('\n').filter(url => url.trim() !== '');
        resultsDiv.innerHTML = ''; // Clear previous results

        if (urls.length === 0) {
            resultsDiv.innerHTML = '<p style="text-align: center; color: #777;">Please enter at least one URL.</p>';
            return;
        }

        urls.forEach(url => {
            checkUrlStatus(url.trim());
        });
    });

    function checkUrlStatus(url) {
        const resultId = `result-${Math.random().toString(36).substr(2, 9)}`;
        const initialResultHTML = `
            <div id="${resultId}" class="result-item">
                <div class="url"><a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a></div>
                <div class="status status-checking">
                    <div class="status-indicator"></div>
                    <span>Checking...</span>
                </div>
            </div>
        `;
        resultsDiv.insertAdjacentHTML('beforeend', initialResultHTML);

        // We use 'no-cors' mode to avoid CORS errors. This means we can't check the status code,
        // but we can detect if the server is reachable.
        fetch(url, { mode: 'no-cors' })
            .then(response => {
                updateResult(resultId, url, 'Online');
            })
            .catch(error => {
                updateResult(resultId, url, 'Offline');
            });
    }

    function updateResult(resultId, url, status) {
        const resultItem = document.getElementById(resultId);
        if (!resultItem) return;

        const statusClass = `status-${status.toLowerCase()}`;
        const updatedResultHTML = `
            <div class="url"><a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a></div>
            <div class="status ${statusClass}">
                <div class="status-indicator"></div>
                <span>${status}</span>
            </div>
        `;
        resultItem.innerHTML = updatedResultHTML;
    }
});
