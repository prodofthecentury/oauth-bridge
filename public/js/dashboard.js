// OAuth Bridge - Enhanced Dashboard for Desktop App Integration

let sessionId = null;
let tokenData = null;
let isTokenRevealed = false;

document.addEventListener('DOMContentLoaded', () => {
    // Parse URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    sessionId = urlParams.get('session');
    const platform = urlParams.get('platform');
    const success = urlParams.get('success');
    const error = urlParams.get('error');

    // Show session ID if present (from desktop app)
    if (sessionId) {
        showSessionBox(sessionId);
    }

    // Handle OAuth callback
    if (success === 'true' && platform) {
        showSuccessBanner(platform);
        // Wait a moment for backend to store token, then fetch it
        setTimeout(() => pollForToken(sessionId), 500);
    }

    // Handle errors
    if (error) {
        showError(getErrorMessage(error));
    }

    // If no session and no success, show waiting state
    if (!sessionId && !success) {
        showWaitingState();
    }
});

function showSessionBox(sid) {
    const sessionBox = document.getElementById('session-box');
    const sessionIdSpan = document.getElementById('session-id');

    sessionBox.style.display = 'block';
    sessionIdSpan.textContent = sid;
}

function showSuccessBanner(platform) {
    const banner = document.getElementById('success-banner');
    banner.style.display = 'flex';
    banner.className = 'success-banner';
    banner.innerHTML = `
        <div class="icon">✅</div>
        <div>
            <strong>Success!</strong><br>
            Connected to ${capitalize(platform)}. The desktop app will retrieve your token automatically.
        </div>
    `;
}

function showWaitingState() {
    const container = document.getElementById('auth-status-container');
    container.innerHTML = `
        <div style="text-align: center; padding: 30px; color: #666;">
            <p style="font-size: 1.2em; margin-bottom: 10px;">⏳ Waiting for authentication...</p>
            <p>Click a platform below to connect your account.</p>
        </div>
    `;
}

function showError(message) {
    const container = document.getElementById('auth-status-container');
    container.innerHTML = `
        <div style="background: #fee; border: 2px solid #fcc; padding: 20px; border-radius: 8px; color: #c33;">
            <strong>❌ Error:</strong> ${message}
        </div>
    `;
}

async function pollForToken(sid) {
    if (!sid) return;

    const container = document.getElementById('auth-status-container');
    container.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <div style="font-size: 2em; margin-bottom: 10px;">⏳</div>
            <p>Retrieving your token...</p>
        </div>
    `;

    try {
        const response = await fetch(`/api/poll/${sid}`);
        const data = await response.json();

        if (data.success) {
            tokenData = data;
            displayToken(data);
        } else {
            // Token not ready yet
            container.innerHTML = `
                <div style="text-align: center; padding: 20px; color: #666;">
                    <p>✅ Authentication successful!</p>
                    <p style="font-size: 0.9em; margin-top: 10px;">
                        Token is being processed. The desktop app will retrieve it automatically.
                    </p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Poll error:', error);
        showError('Failed to retrieve token. Please try again.');
    }
}

function displayToken(data) {
    const detailsSection = document.getElementById('token-details');
    detailsSection.style.display = 'block';

    document.getElementById('platform-name').textContent = capitalize(data.platform);
    document.getElementById('token-preview').textContent = maskToken(data.access_token);
    document.getElementById('refresh-token-preview').textContent = data.refresh_token ? maskToken(data.refresh_token) : 'N/A';
    document.getElementById('expires-in').textContent = formatExpiry(data.expires_in);
    document.getElementById('token-timestamp').textContent = new Date().toLocaleString();

    const container = document.getElementById('auth-status-container');
    container.innerHTML = `
        <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 20px; border-radius: 8px;">
            <h3 style="margin: 0 0 10px 0;">✅ Token Retrieved Successfully</h3>
            <p style="margin: 0;">Your ${capitalize(data.platform)} account is now connected. The desktop app has received your authentication.</p>
        </div>
    `;
}

function connectPlatform(platform) {
    if (sessionId) {
        window.location.href = `/auth/${platform}?session=${sessionId}`;
    } else {
        window.location.href = `/auth/${platform}`;
    }
}

function copySessionId() {
    const sessionIdText = document.getElementById('session-id').textContent;
    copyToClipboard(sessionIdText, 'Session ID copied!');
}

function copyAccessToken() {
    if (!tokenData || !tokenData.access_token) {
        alert('No token available to copy');
        return;
    }
    copyToClipboard(tokenData.access_token, 'Access token copied to clipboard!');
}

function toggleTokenReveal() {
    isTokenRevealed = !isTokenRevealed;
    const tokenPreview = document.getElementById('token-preview');
    const refreshPreview = document.getElementById('refresh-token-preview');

    if (isTokenRevealed) {
        tokenPreview.textContent = tokenData.access_token;
        if (tokenData.refresh_token) {
            refreshPreview.textContent = tokenData.refresh_token;
        }
    } else {
        tokenPreview.textContent = maskToken(tokenData.access_token);
        if (tokenData.refresh_token) {
            refreshPreview.textContent = maskToken(tokenData.refresh_token);
        }
    }
}

async function copyToClipboard(text, successMessage) {
    try {
        await navigator.clipboard.writeText(text);

        // Show temporary success message
        const originalContent = document.body.innerHTML;
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #10b981;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = `✅ ${successMessage}`;
        document.body.appendChild(notification);

        setTimeout(() => notification.remove(), 2000);
    } catch (error) {
        alert('Failed to copy. Please copy manually.');
    }
}

function maskToken(token) {
    if (!token) return 'N/A';
    if (token.length <= 12) return '••••••••';
    return token.substring(0, 8) + '•'.repeat(Math.min(20, token.length - 8));
}

function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatExpiry(seconds) {
    if (!seconds) return 'Unknown';
    const hours = Math.floor(seconds / 3600);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''}`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''}`;
    return `${seconds} seconds`;
}

function getErrorMessage(error) {
    const messages = {
        'no_code': 'No authorization code received from OAuth provider',
        'token_exchange_failed': 'Failed to exchange authorization code for access token',
        'invalid_session': 'Invalid or expired session ID'
    };
    return messages[error] || 'An unknown error occurred';
}
