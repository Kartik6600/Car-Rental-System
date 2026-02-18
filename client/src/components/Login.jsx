import { useState,useContext } from 'react';
import { AppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Login = () => {
  const { setShowLogin, axios, setToken, navigate, backendUrl } = useContext(AppContext);
  const [state, setState] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (event) => {
  try {
    event.preventDefault();

    const { data } = await axios.post(
      `${backendUrl}/api/user/register`,
      { name, email, password }
    );

    if (data.success) {
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setShowLogin(false);
      navigate('/');
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};


  return (
    <div
      onClick={() => setShowLogin(false)}
      className="fixed top-0 bottom-0 left-0 right-0 z-50 flex items-center justify-center bg-black/50"
    >
      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-[#f0f4ff] via-[#e8f3f1] to-[#fdfcff] rounded-xl px-8 py-10 w-80 sm:w-[360px] flex flex-col gap-6 drop-shadow-lg/50 shadow-cyan-500/50"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          <span className="text-primary">User</span> {state === 'login' ? 'Login' : 'Sign Up'}
        </h2>

        {state === 'register' && (
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="text-sm font-medium text-gray-600">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="p-3 rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium text-gray-600">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="p-3 rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm font-medium text-gray-600">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="p-3 rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:bg-primary-dull text-white font-medium py-2 rounded-md transition-all"
        >
          {state === 'register' ? 'Create Account' : 'Login'}
        </button>

        <p className="text-center text-sm text-gray-600">
          {state === 'register' ? (
            <>
              Already have an account?{' '}
              <span onClick={() => setState('login')} className="text-primary font-medium cursor-pointer hover:underline">
                Login
              </span>
            </>
          ) : (
            <>
              Don’t have an account?{' '}
              <span onClick={() => setState('register')} className="text-primary font-medium cursor-pointer hover:underline">
                Sign Up
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default Login;
