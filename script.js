function navigateTo(screen, pushState = true) {
  const target = document.getElementById(screen);
  if (!target) return;

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  target.classList.add('active');

  if (pushState) {
    history.pushState({ screen }, '', `#${screen}`);
  }
}

function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  if (email) {
    alert('✅ Login successful!');
    navigateTo('profile');
  } else {
    alert('Please enter your email');
  }
}

function handleSignup() {
  const name = document.getElementById('full-name').value.trim();
  if (name) {
    alert('🎉 Account created successfully!');
    navigateTo('profile');
  } else {
    alert('Please fill in all required fields');
  }
}

function logout() {
  if (confirm('Logout?')) {
    navigateTo('landing');
  }
}

function handlePopState() {
  const screen = location.hash.replace('#', '') || 'landing';
  navigateTo(screen, false);
}

window.addEventListener('popstate', handlePopState);
window.addEventListener('DOMContentLoaded', () => {
  const initialScreen = location.hash.replace('#', '') || 'landing';
  navigateTo(initialScreen, false);
  history.replaceState({ screen: initialScreen }, '', `#${initialScreen}`);
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    navigateTo('landing');
  }
});