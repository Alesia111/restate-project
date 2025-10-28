import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import OAuth from '../components/OAuth';
import http from '../api/http';
import { signInStart, signInSuccess, signInFailure } from '../redux/userSlice';
import '../styles/signIn.css';

export default function SignIn() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { loading, error } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.id]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(signInStart());
      const { data } = await http.post('/api/auth/signin', formData);
      dispatch(signInSuccess(data));
      navigate('/');
    } catch (err) {
      dispatch(
        signInFailure(err?.response?.data?.message || 'Failed to sign in')
      );
    }
  };

  return (
    <div className="signin-container">
      <div className="signin-box">
        <h1 className="signin-title">Sign In</h1>

        <form onSubmit={handleSubmit} className="signin-form">
          <input
            type="email"
            placeholder="Email"
            className="signin-input"
            id="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="signin-input"
            id="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button disabled={loading} className="signin-button">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
          <OAuth />
        </form>

        <div className="signin-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/sign-up" className="signin-link">
              Sign up
            </Link>
          </p>
        </div>

        {error && <p className="signin-error">{error}</p>}
      </div>
    </div>
  );
}
