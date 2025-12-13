// Authentication module for Steam OAuth
const AuthModule = (() => {
    let currentUser = null;
    let supabaseClient = null;

    async function init() {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        
        const { data: { session } } = await supabaseClient.auth.getSession();
        
        if (session) {
            currentUser = {
                id: session.user.id,
                email: session.user.email
            };
            updateUI();
        }

        setupModalHandlers();
        setupFormHandlers();
    }

    function setupModalHandlers() {
        const loginBtn = document.querySelector('.login-btn-trigger');
        const signupBtn = document.querySelector('.signup-btn-trigger');
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        const modalCloses = document.querySelectorAll('.modal-close');
        const switchToSignup = document.querySelector('.switch-to-signup');
        const switchToLogin = document.querySelector('.switch-to-login');

        loginBtn.addEventListener('click', () => {
            loginModal.classList.add('show');
        });

        signupBtn.addEventListener('click', () => {
            signupModal.classList.add('show');
        });

        modalCloses.forEach(closeBtn => {
            closeBtn.addEventListener('click', () => {
                const modalId = closeBtn.getAttribute('data-modal');
                const modal = document.getElementById(modalId);
                modal.classList.remove('show');
            });
        });

        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.remove('show');
            }
        });

        switchToSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.classList.remove('show');
            signupModal.classList.add('show');
        });

        switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupModal.classList.remove('show');
            loginModal.classList.add('show');
        });
    }

    function setupFormHandlers() {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');

        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            try {
                const { data, error } = await supabaseClient.auth.signInWithPassword({
                    email: email,
                    password: password
                });

                if (error) throw error;

                currentUser = {
                    id: data.user.id,
                    email: data.user.email
                };

                updateUI();
                document.getElementById('loginModal').classList.remove('show');
                loginForm.reset();
                alert('Successfully logged in!');
            } catch (error) {
                console.error('Login error:', error);
                alert('Login failed: ' + error.message);
            }
        });

        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const passwordConfirm = document.getElementById('signupPasswordConfirm').value;

            if (password !== passwordConfirm) {
                alert('Passwords do not match!');
                return;
            }

            try {
                const { data, error } = await supabaseClient.auth.signUp({
                    email: email,
                    password: password
                });

                if (error) throw error;

                alert('Sign up successful! Please check your email to confirm your account.');
                document.getElementById('signupModal').classList.remove('show');
                signupForm.reset();
            } catch (error) {
                console.error('Signup error:', error);
                alert('Sign up failed: ' + error.message);
            }
        });
    }

    async function logout() {
        try {
            await supabaseClient.auth.signOut();
            currentUser = null;
            updateUI();
        } catch (error) {
            console.error('Logout failed:', error);
        }
    }

    function updateUI() {
        const authButtons = document.querySelector('.auth-buttons');
        
        if (currentUser) {
            authButtons.innerHTML = `
                <span style="color: var(--text-color); margin-right: 10px;">${currentUser.email}</span>
                <button class="auth-btn logout-btn-trigger">Logout</button>
            `;
            
            const logoutBtn = document.querySelector('.logout-btn-trigger');
            logoutBtn.addEventListener('click', logout);
        } else {
            authButtons.innerHTML = `
                <button class="auth-btn login-btn-trigger">Log In</button>
                <button class="auth-btn signup-btn-trigger">Sign Up</button>
            `;
            
            const loginBtn = document.querySelector('.login-btn-trigger');
            const signupBtn = document.querySelector('.signup-btn-trigger');
            
            loginBtn.addEventListener('click', () => {
                document.getElementById('loginModal').classList.add('show');
            });
            
            signupBtn.addEventListener('click', () => {
                document.getElementById('signupModal').classList.add('show');
            });
        }
    }

    function getCurrentUser() {
        return currentUser;
    }

    return {
        init,
        logout,
        getCurrentUser
    };
})();

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => AuthModule.init());
} else {
    AuthModule.init();
}