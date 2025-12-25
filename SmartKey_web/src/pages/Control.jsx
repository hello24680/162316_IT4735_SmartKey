import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import controlService from '../services/controlService';
import UnlockButton from '../components/control/UnlockButton';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Control = () => {
  const [passwordLoading, setPasswordLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const handleUnlock = async () => {
    try {
      await controlService.unlockDoor();
      toast.success('Door unlocked successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to unlock door');
    }
  };

  const handleChangePassword = async (data) => {
    setPasswordLoading(true);
    try {
      await controlService.changePassword(data.password);
      toast.success('Password changed successfully');
      reset();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      <Card title="Door Control">
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-base text-base-content/70 mb-6">
              Click the button below to unlock the door remotely
            </p>
            <UnlockButton onUnlock={handleUnlock} />
          </div>
        </div>
      </Card>

      <Card title="Change System Password">
        <form onSubmit={handleSubmit(handleChangePassword)} className="space-y-4">
          <Input
            label="New Password"
            type="password"
            placeholder="Enter new password"
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters'
              }
            })}
          />
          
          <Input
            label="Confirm New Password"
            type="password"
            placeholder="Confirm new password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword', {
              required: 'Please confirm password',
              validate: (value, formValues) => 
                value === formValues.password || 'Passwords do not match'
            })}
          />

          <Button type="submit" loading={passwordLoading}>
            Change Password
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default Control;
