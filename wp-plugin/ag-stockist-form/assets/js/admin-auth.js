    // ---- Auth Gate ----
    (function() {
        const HASH = '912ed8c4d6069ae5fd01328045e411147825572036685a426822d777c1b5f53b';
        const AUTH_KEY = 'adamsgas_admin_auth';

        async function sha256(text) {
            const data = new TextEncoder().encode(text);
            const hash = await crypto.subtle.digest('SHA-256', data);
            return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
        }

        function unlock() {
            document.getElementById('authGate').classList.add('auth-gate--hidden');
            document.getElementById('adminContent').classList.remove('admin-content--locked');
            sessionStorage.setItem(AUTH_KEY, '1');
        }

        // Check if already authed this session
        if (sessionStorage.getItem(AUTH_KEY) === '1') {
            unlock();
        }

        document.getElementById('authForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const input = document.getElementById('authPassword');
            const error = document.getElementById('authError');
            const hashed = await sha256(input.value);

            if (hashed === HASH) {
                unlock();
            } else {
                input.classList.add('auth-card__input--error');
                error.style.display = 'block';
                setTimeout(() => input.classList.remove('auth-card__input--error'), 400);
                input.value = '';
                input.focus();
            }
        });
    })();
