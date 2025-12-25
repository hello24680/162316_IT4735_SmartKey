import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import authService from '../services/authService';
import RegisterForm from '../components/auth/RegisterForm';
import Card from '../components/ui/Card';

const Register = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (data) => {
    setLoading(true);
    try {
      await authService.register(data.email, data.password);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="w-full max-w-md p-4">
        <Card title="Register for IoT Smart Lock">
          <RegisterForm onSubmit={handleRegister} loading={loading} />
          <div className="mt-4 text-center">
            <span className="text-sm">Already have an account? </span>
            <Link to="/login" className="text-sm text-primary hover:underline">
              Login
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Register;
