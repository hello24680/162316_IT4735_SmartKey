import { useState } from 'react';
import { Unlock } from 'lucide-react';
import Button from '../ui/Button';

const UnlockButton = ({ onUnlock }) => {
  const [loading, setLoading] = useState(false);

  const handleUnlock = async () => {
    setLoading(true);
    try {
      await onUnlock();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      onClick={handleUnlock}
      loading={loading}
      className="w-full btn-lg text-xl py-6 flex items-center justify-center gap-3"
    >
      <Unlock size={28} />
      Unlock Door
    </Button>
  );
};

export default UnlockButton;
