const { useState, useEffect } = React;

function App() {
  const [screen, setScreen] = useState(() => window.location.hash.replace('#', '') || 'landing');
  const [form, setForm] = useState({
    loginEmail: '',
    loginPassword: '',
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: 'yes',
  });

  useEffect(() => {
    const onPopState = () => {
      setScreen(window.location.hash.replace('#', '') || 'landing');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (window.location.hash.replace('#', '') !== screen) {
      history.pushState({ screen }, '', `#${screen}`);
    }
  }, [screen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setScreen('landing');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (target) => setScreen(target);

  const handleLogin = (event) => {
    event.preventDefault();
    if (form.loginEmail.trim()) {
      alert('✅ Login successful!');
      handleNavigate('profile');
    } else {
      alert('Please enter your email');
    }
  };

  const handleSignup = (event) => {
    event.preventDefault();
    if (form.fullName.trim()) {
      alert('🎉 Account created successfully!');
      handleNavigate('profile');
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleInput = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const logout = () => {
    if (window.confirm('Logout?')) {
      handleNavigate('landing');
    }
  };

  return (
    <div className="screen active">
      {screen === 'landing' && (
        <div className="p-10">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Welcome to PopX</h1>
          <p className="text-gray-600 mb-10">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

          <button
            onClick={() => handleNavigate('signup')}
            className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3.5 rounded-xl mb-4 transition"
          >
            Create Account
          </button>

          <button
            onClick={() => handleNavigate('login')}
            className="w-full bg-violet-100 hover:bg-violet-200 text-violet-700 font-medium py-3.5 rounded-xl transition"
          >
            Already Registered? Login
          </button>
        </div>
      )}

      {screen === 'login' && (
        <div className="p-10">
          <h2 className="text-2xl font-semibold mb-1">Sign in to your PopX account</h2>
          <p className="text-gray-600 mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                id="login-email"
                name="loginEmail"
                type="email"
                value={form.loginEmail}
                onChange={handleInput}
                placeholder="Enter email address"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                id="login-password"
                name="loginPassword"
                type="password"
                value={form.loginPassword}
                onChange={handleInput}
                placeholder="Enter password"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-violet-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3.5 rounded-xl transition"
            >
              Login
            </button>
          </form>

          <p onClick={() => handleNavigate('signup')} className="text-center text-violet-600 hover:underline mt-6 cursor-pointer">
            Don't have an account? Sign up
          </p>
        </div>
      )}

      {screen === 'signup' && (
        <div className="p-10">
          <h2 className="text-2xl font-semibold mb-1">Create your PopX account</h2>
          <p className="text-gray-600 mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

          <form className="space-y-4" onSubmit={handleSignup}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="full-name"
                name="fullName"
                type="text"
                value={form.fullName}
                onChange={handleInput}
                placeholder="Marry Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone number <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleInput}
                placeholder="123-456-7890"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleInput}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleInput}
                placeholder="Create a password"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company name</label>
              <input
                id="company"
                name="company"
                type="text"
                value={form.company}
                onChange={handleInput}
                placeholder="Company name"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Are you an Agency?</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="agency"
                    value="yes"
                    checked={form.agency === 'yes'}
                    onChange={handleInput}
                    className="accent-violet-600"
                  />
                  <span>Yes</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="agency"
                    value="no"
                    checked={form.agency === 'no'}
                    onChange={handleInput}
                    className="accent-violet-600"
                  />
                  <span>No</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-8 bg-violet-600 hover:bg-violet-700 text-white font-medium py-3.5 rounded-xl transition"
            >
              Create Account
            </button>
          </form>
        </div>
      )}

      {screen === 'profile' && (
        <div className="p-10">
          <h2 className="text-2xl font-semibold mb-6">Account Settings</h2>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden">
              <img src="https://i.pravatar.cc/150?u=marry" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-semibold">Marry Doe</h3>
              <p className="text-sm text-gray-500">Marry@gmail.com</p>
            </div>
          </div>

          <div className="prose text-sm text-gray-600 mb-10">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => alert('Edit Profile clicked!')}
              className="py-3 border border-gray-300 hover:bg-gray-50 rounded-xl font-medium"
            >
              Edit Profile
            </button>
            <button
              onClick={logout}
              className="py-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
