import { useForm } from 'react-hook-form';
import Input from '../ui/Input';
import Button from '../ui/Button';

const LoginForm = ({ onSubmit, loading = false }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        error={errors.email?.message}
        {...register('email', { 
          required: 'Email is required',
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: 'Invalid email address'
          }
        })}
      />
      
      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
        error={errors.password?.message}
        {...register('password', { 
          required: 'Password is required'
        })}
      />

      <Button type="submit" loading={loading} className="w-full mt-6">
        Login
      </Button>
    </form>
  );
};

export default LoginForm;
