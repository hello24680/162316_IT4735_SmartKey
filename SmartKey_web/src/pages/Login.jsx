import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import useAuthStore from '../stores/authStore';
import LoginForm from '../components/auth/LoginForm';
import Card from '../components/ui/Card';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);

  const handleLogin = async (data) => {
    setLoading(true);
    try {
      const success = await login(data.email, data.password);
      if (success) {
        navigate('/logs');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <div className="w-full max-w-md">
        <Card title="Login to IoT Smart Lock">
          <LoginForm onSubmit={handleLogin} loading={loading} />
          <div className="mt-4 text-center">
            <span className="text-sm">Don't have an account? </span>
            <Link to="/register" className="text-sm text-primary hover:underline">
              Register
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;
