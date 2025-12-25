import { useState } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';

const AddCardModal = ({ isOpen, onClose, onAdd, loading = false }) => {
  const [idCard, setIdCard] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!idCard.trim()) {
      setError('Card ID is required');
      return;
    }
    onAdd(idCard);
    setIdCard('');
    setError('');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Card"
      actions={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} loading={loading}>
            Add
          </Button>
        </>
      }
    >
      <Input
        label="Card ID"
        placeholder="Enter card ID"
        value={idCard}
        onChange={(e) => setIdCard(e.target.value)}
        error={error}
      />
    </Modal>
  );
};

export default AddCardModal;
