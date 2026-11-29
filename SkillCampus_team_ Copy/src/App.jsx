
import React, { useState, useEffect } from 'react';

// MAIN DASHBOARD

// LOGIN AND REGISTRATION CONNECTED TO BACKEND
function AuthGate({ onLogin }) {
  const [mode, setMode] = useState('signup');
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/${mode === 'signup' ? 'register' : 'login'}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(
            mode === 'signup'
              ? {
                  name: name.trim(),
                  email: email.trim().toLowerCase(),
                  password,
                  college: college.trim()
                }
              : {
                  email: email.trim().toLowerCase(),
                  password
                }
          )
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.message || 'Authentication failed.');
        return;
      }

      onLogin({
        ...data.user,
        token: data.token
      });

    } catch (error) {
      console.error('Authentication error:', error);
      setError('Cannot connect to server. Check whether backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-white flex items-center justify-center p-5">
      <div className="w-full max-w-md rounded-3xl border border-purple-500/30 bg-[#151827] p-8 shadow-2xl">

        <div className="text-center mb-7">
          <div className="inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 text-xl font-black">
            SC
          </div>

          <h1 className="text-3xl font-black mt-3">
            Skill<span className="text-purple-400">Campus</span>
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Teach what you know, learn what you don't
          </p>
        </div>

        <div className="flex rounded-xl bg-gray-900 p-1 mb-6">
          {['login', 'signup'].map(m => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setError('');
              }}
              className={
                'w-1/2 py-2.5 rounded-lg font-semibold ' +
                (mode === m
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400')
              }
            >
              {m === 'login' ? 'Login' : 'Sign Up'}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-4">

          {mode === 'signup' && (
            <>
              <label className="block text-sm">
                Full Name
                <input
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1 w-full rounded-xl bg-gray-900 border border-gray-700 p-3 text-white"
                />
              </label>

              <label className="block text-sm">
                College
                <input
                  required
                  value={college}
                  onChange={e => setCollege(e.target.value)}
                  placeholder="College name"
                  className="mt-1 w-full rounded-xl bg-gray-900 border border-gray-700 p-3 text-white"
                />
              </label>
            </>
          )}

          <label className="block text-sm">
            Email
            <input
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="mt-1 w-full rounded-xl bg-gray-900 border border-gray-700 p-3 text-white"
            />
          </label>

          <label className="block text-sm">
            Password
            <input
              required
              minLength={mode === 'signup' ? 8 : 1}
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-1 w-full rounded-xl bg-gray-900 border border-gray-700 p-3 text-white"
            />
          </label>

          {error && (
            <p role="alert" className="text-red-400 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 py-3 font-bold"
          >
            {loading
              ? 'Please wait...'
              : mode === 'login'
                ? 'Login to SkillCampus'
                : 'Create Student Account'}
          </button>

        </form>

      </div>
    </div>
  );
}

function App({ account }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadStudents = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch('http://localhost:5000/api/skills/discover', {
          headers: {
            Authorization: `Bearer ${account.token}`
          }
        });
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Failed to load students.');
        }

        if (active) setStudents(data.students);
      } catch (error) {
        if (active) setError(error.message || 'Failed to load students.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadStudents();

    return () => {
      active = false;
    };
  }, [account.token]);

  return (
    <main className="min-h-screen bg-[#090D16] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-black">
          Discover <span className="text-purple-400">Skills</span>
        </h1>
        <p className="mt-2 text-gray-400">
          Find students to learn from and share skills with.
        </p>

        {loading && <p className="mt-8 text-gray-300">Loading students...</p>}
        {error && <p role="alert" className="mt-8 text-red-400">{error}</p>}
        {!loading && !error && students.length === 0 && (
          <p className="mt-8 text-gray-300">
            No other students with saved skills were found yet.
          </p>
        )}

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {students.map(student => (
            <article
              key={student.id}
              className="rounded-2xl border border-purple-500/30 bg-[#151827] p-6"
            >
              <h2 className="text-xl font-bold">{student.name}</h2>
              <p className="mt-1 text-sm text-gray-400">{student.college}</p>

              <div className="mt-5">
                <h3 className="text-sm font-semibold text-purple-300">Teaching</h3>
                <p className="mt-1 text-sm text-gray-200">
                  {student.skillsTeaching.length
                    ? student.skillsTeaching.map(skill => skill.name).join(', ')
                    : 'No teaching skills listed'}
                </p>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-semibold text-pink-300">Learning</h3>
                <p className="mt-1 text-sm text-gray-200">
                  {student.skillsLearning.length
                    ? student.skillsLearning.map(skill => skill.name).join(', ')
                    : 'No learning skills listed'}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}


// SESSION MANAGEMENT
function SkillCampusEntry({ AppComponent }) {
  const [account, setAccount] = useState(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem('skillcampus_auth_session')
      );
    } catch {
      return null;
    }
  });

  const login = (user) => {
    sessionStorage.setItem(
      'skillcampus_auth_session',
      JSON.stringify(user)
    );
    setAccount(user);
  };

  const logout = () => {
    sessionStorage.removeItem('skillcampus_auth_session');
    setAccount(null);
  };

  return account
    ? (
      <>
        <div className="fixed bottom-4 left-4 z-[100] flex items-center gap-2 rounded-xl bg-gray-900 border border-purple-500/50 px-3 py-2 text-white text-xs shadow-xl">
          <span>Signed in: {account.name}</span>
          <button
            onClick={logout}
            className="rounded-lg bg-purple-600 px-3 py-2 font-bold"
          >
            Logout
          </button>
        </div>

        <AppComponent key={account.id} account={account} />
      </>
    )
    : <AuthGate onLogin={login} />;
}

export default function Entry() {
  return <SkillCampusEntry AppComponent={App} />;
}
