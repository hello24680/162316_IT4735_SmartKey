import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import controlService from '../../services/controlService';

const CurrentFaceImage = ({ refreshTrigger }) => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchImage = async () => {
    setLoading(true);
    try {
      const url = await controlService.getCurrentFaceImage();
      setImageUrl(url);
    } catch (error) {
      console.error('Failed to fetch face image:', error);
      setImageUrl(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImage();
  }, [refreshTrigger]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Current Face Image</h3>
        <button onClick={fetchImage} className="btn btn-ghost btn-sm" disabled={loading}>
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="border border-base-300 rounded-lg p-4 min-h-[200px] flex items-center justify-center bg-base-200">
        {loading ? (
          <span className="loading loading-spinner loading-lg"></span>
        ) : imageUrl ? (
          <img src={imageUrl} alt="Current Face" className="max-w-full max-h-[400px] rounded-lg" />
        ) : (
          <p className="text-base-content/50">No face image configured</p>
        )}
      </div>
    </div>
  );
};

export default CurrentFaceImage;
