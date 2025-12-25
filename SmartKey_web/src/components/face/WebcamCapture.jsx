import { useState, useRef } from 'react';
import Webcam from 'react-webcam';
import { Camera, X } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

const WebcamCapture = ({ onCapture }) => {
  const [showWebcam, setShowWebcam] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const webcamRef = useRef(null);

  const handleCapture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setCapturedImage(imageSrc);
  };

  const handleConfirm = () => {
    onCapture(capturedImage);
    setCapturedImage(null);
    setShowWebcam(false);
  };

  const handleCancel = () => {
    setCapturedImage(null);
    setShowWebcam(false);
  };

  return (
    <>
      <Button onClick={() => setShowWebcam(true)}>
        <Camera size={18} className="mr-1" /> Capture from Webcam
      </Button>

      <Modal
        isOpen={showWebcam}
        onClose={handleCancel}
        title={capturedImage ? 'Preview Captured Image' : 'Capture Face Image'}
        actions={
          capturedImage ? (
            <>
              <Button variant="ghost" onClick={() => setCapturedImage(null)}>
                Retake
              </Button>
              <Button onClick={handleConfirm}>
                Confirm
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={handleCancel}>
                Cancel
              </Button>
              <Button onClick={handleCapture}>
                Capture
              </Button>
            </>
          )
        }
      >
        <div className="flex justify-center">
          {capturedImage ? (
            <img src={capturedImage} alt="Captured" className="max-w-full rounded-lg" />
          ) : (
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="rounded-lg"
              videoConstraints={{ facingMode: 'user' }}
            />
          )}
        </div>
      </Modal>
    </>
  );
};

export default WebcamCapture;
