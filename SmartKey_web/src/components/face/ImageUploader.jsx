import { useDropzone } from 'react-dropzone';
import { Upload } from 'lucide-react';

const ImageUploader = ({ onUpload }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': ['.jpeg', '.jpg', '.png'] },
    maxSize: 2 * 1024 * 1024, // 2MB
    multiple: false,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        onUpload(acceptedFiles[0]);
      }
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
        ${isDragActive ? 'border-primary bg-primary/10' : 'border-base-300 hover:border-primary'}`}
    >
      <input {...getInputProps()} />
      <Upload size={48} className="mx-auto mb-4 text-base-content/50" />
      {isDragActive ? (
        <p>Drop the image here...</p>
      ) : (
        <>
          <p className="mb-2">Drag and drop an image here, or click to select</p>
          <p className="text-sm text-base-content/50">Max size: 2MB (JPG, PNG)</p>
        </>
      )}
    </div>
  );
};

export default ImageUploader;
