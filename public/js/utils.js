// Utility function to format dates like "2 mins ago"
function timeAgo(dateString) {
    if (!dateString) return "Never";
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    if (seconds < 60) return "Just now";
    if (seconds < 3600) {
        const m = Math.floor(seconds / 60);
        return `${m} min${m > 1 ? 's' : ''} ago`;
    }
    if (seconds < 86400) {
        const h = Math.floor(seconds / 3600);
        return `${h} hour${h > 1 ? 's' : ''} ago`;
    }
    if (seconds < 2592000) {
        const d = Math.floor(seconds / 86400);
        return `${d} day${d > 1 ? 's' : ''} ago`;
    }
    const mn = Math.floor(seconds / 2592000);
    return `${mn} month${mn > 1 ? 's' : ''} ago`;
}

// Toast notification
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// Fetch helper wrapper
async function apiFetch(url, options = {}) {
    try {
        const res = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            }
        });
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error || 'API Request Failed');
        }
        return data;
    } catch (e) {
        showToast(e.message, 'error');
        throw e;
    }
}

// Logout handler
async function logout() {
    try {
        await apiFetch('/api/logout', { method: 'POST' });
        window.location.href = '/';
    } catch (e) {}
}

const statusBadgeClass = (status) => {
    let s = status.replace(' ', '');
    return `badge badge-${s}`;
}

async function checkSession(expectedRole) {
    try {
        const res = await fetch('/api/session');
        const data = await res.json();
        
        if (!data.loggedin) {
            window.location.href = '/';
            return null;
        }
        if (expectedRole && data.role !== expectedRole) {
            window.location.href = `/${data.role}_dashboard.html`;
            return null;
        }
        // Build Nav
        const navRight = document.getElementById('nav-right');
        if (navRight) {
            navRight.innerHTML = `
                <span style="color: var(--text-secondary)">${data.username || data.email} (${data.role})</span>
                <button onclick="logout()" class="btn btn-danger" style="padding: 0.25rem 0.75rem; font-size:0.875rem">Logout</button>
            `;
        }
        return data;
    } catch (e) {
        window.location.href = '/';
        return null;
    }
}
