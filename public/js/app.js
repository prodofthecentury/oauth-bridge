// OAuth Bridge - Dashboard JavaScript

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session');
    const platform = urlParams.get('platform');
    const success = urlParams.get('success');
    const error = urlParams.get('error');

    const statusMessage = document.getElementById('status-message');
    const tokenDisplay = document.getElementById('token-display');
    const tokenActions = document.getElementById('token-actions');
    const platformName = document.getElementById('platform-name');
    const sessionIdSpan = document.getElementById('session-id');
    const expiresIn = document.getElementById('expires-in');
    const tokenStatus = document.getElementById('token-status');
    const copyTokenBtn = document.getElementById('copy-token');
    const revealTokenBtn = document.getElementById('reveal-token');

    let tokenData = null;
    let isRevealed = false;

    // Show error message
    if (error) {
        showStatus('error', getErrorMessage(error));
        return;
    }

    // Show success message and fetch token
    if (success && sessionId) {
        showStatus('success', `✅ Successfully connected to ${capitalize(platform)}!`);
        fetchToken(sessionId);
    } else if (sessionId) {
        fetchToken(sessionId);
    }

    // Fetch token from API
    async function fetchToken(sessionId) {
        try {
            const response = await fetch(`/api/token/${sessionId}`);

            if (!response.ok) {
                throw new Error('Token not found');
            }

            tokenData = await response.json();
            displayToken(tokenData);
        } catch (error) {
            showStatus('error', '❌ Failed to retrieve token. Please try again.');
            console.error('Token fetch error:', error);
        }
    }

    // Display token information
    function displayToken(data) {
        platformName.textContent = capitalize(data.platform);
        sessionIdSpan.textContent = sessionId;
        expiresIn.textContent = formatExpiry(data.expires_in);
        tokenStatus.textContent = '✅ Active';
        tokenStatus.style.color = '#10b981';

        // Display masked token
        tokenDisplay.innerHTML = `<code class="masked">${maskToken(data.access_token)}</code>`;
        tokenDisplay.classList.add('masked');
        tokenActions.style.display = 'flex';
    }

    // Copy token to clipboard
    copyTokenBtn.addEventListener('click', async () => {
        if (!tokenData) return;

        try {
            await navigator.clipboard.writeText(tokenData.access_token);
            copyTokenBtn.textContent = '✅ Copied!';
            copyTokenBtn.style.background = '#10b981';

            setTimeout(() => {
                copyTokenBtn.textContent = '📋 Copy Token';
                copyTokenBtn.style.background = '';
            }, 2000);
        } catch (error) {
            alert('Failed to copy token. Please copy manually.');
        }
    });

    // Reveal/hide token
    revealTokenBtn.addEventListener('click', () => {
        if (!tokenData) return;

        isRevealed = !isRevealed;

        if (isRevealed) {
            tokenDisplay.innerHTML = `<code>${tokenData.access_token}</code>`;
            tokenDisplay.classList.remove('masked');
            revealTokenBtn.textContent = '🙈 Hide Token';
        } else {
            tokenDisplay.innerHTML = `<code class="masked">${maskToken(tokenData.access_token)}</code>`;
            tokenDisplay.classList.add('masked');
            revealTokenBtn.textContent = '👁️ Reveal Token';
        }
    });

    // Helper functions
    function showStatus(type, message) {
        const alertClass = type === 'success' ? 'alert-success' : 'alert-error';
        statusMessage.innerHTML = `<div class="alert ${alertClass}">${message}</div>`;
    }

    function maskToken(token) {
        if (!token) return '';
        const visible = 8;
        return token.substring(0, visible) + '•'.repeat(Math.max(0, token.length - visible));
    }

    function capitalize(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function formatExpiry(seconds) {
        if (!seconds) return 'Unknown';
        const hours = Math.floor(seconds / 3600);
        const days = Math.floor(hours / 24);

        if (days > 0) {
            return `${days} day${days > 1 ? 's' : ''}`;
        } else if (hours > 0) {
            return `${hours} hour${hours > 1 ? 's' : ''}`;
        } else {
            return `${seconds} seconds`;
        }
    }

    function getErrorMessage(error) {
        const messages = {
            'no_code': '❌ No authorization code received',
            'token_exchange_failed': '❌ Failed to exchange code for token',
            'invalid_session': '❌ Invalid session ID'
        };
        return messages[error] || '❌ An unknown error occurred';
    }
});
