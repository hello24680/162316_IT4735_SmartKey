import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { Plus } from 'lucide-react';
import cardService from '../services/cardService';
import CardList from '../components/cards/CardList';
import AddCardModal from '../components/cards/AddCardModal';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Cards = () => {
  const [cards, setCards] = useState([]);
  const [_loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [addLoading, setAddLoading] = useState(false);

  const fetchCards = async () => {
    setLoading(true);
    try {
      const data = await cardService.getCards();
      setCards(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch cards');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCard = async (idCard) => {
    setAddLoading(true);
    try {
      await cardService.addCard(idCard);
      toast.success('Card added successfully');
      setModalOpen(false);
      fetchCards();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add card');
    } finally {
      setAddLoading(false);
    }
  };

  const handleDeleteCard = async (id) => {
    if (!confirm('Are you sure you want to delete this card?')) return;
    
    try {
      await cardService.deleteCard(id);
      toast.success('Card deleted successfully');
      fetchCards();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete card');
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  return (
    <div className="w-full">
      <Card
        title="Card Management"
        actions={
          <Button onClick={() => setModalOpen(true)}>
            <Plus size={18} className="mr-1" /> Add Card
          </Button>
        }
      >
        <CardList cards={cards} onDelete={handleDeleteCard} />
      </Card>

      <AddCardModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAddCard}
        loading={addLoading}
      />
    </div>
  );
};

export default Cards;
