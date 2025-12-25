import { useState } from 'react';
import { toast } from 'react-hot-toast';
import controlService from '../services/controlService';
import WebcamCapture from '../components/face/WebcamCapture';
import ImageUploader from '../components/face/ImageUploader';
import CurrentFaceImage from '../components/face/CurrentFaceImage';
import Card from '../components/ui/Card';

const FaceConfig = () => {
  const [uploading, setUploading] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleImageUpload = async (imageSource) => {
    setUploading(true);
    try {
      let file;
      
      if (typeof imageSource === 'string') {
        // Base64 from webcam
        const response = await fetch(imageSource);
        const blob = await response.blob();
        file = new File([blob], 'face.jpg', { type: 'image/jpeg' });
      } else {
        // File from uploader
        file = imageSource;
      }

      const formData = new FormData();
      formData.append('image', file);

      await controlService.uploadFaceImage(formData);
      toast.success('Face image uploaded successfully');
      setRefreshTrigger(prev => prev + 1);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card title="Face Configuration">
        <div className="space-y-6">
          <CurrentFaceImage refreshTrigger={refreshTrigger} />

          <div className="divider">Upload New Face Image</div>

          <div className="space-y-4">
            <WebcamCapture onCapture={handleImageUpload} />
            
            <div className="divider">OR</div>
            
            <ImageUploader onUpload={handleImageUpload} />
          </div>

          {uploading && (
            <div className="alert">
              <span className="loading loading-spinner"></span>
              <span>Uploading image...</span>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default FaceConfig;
