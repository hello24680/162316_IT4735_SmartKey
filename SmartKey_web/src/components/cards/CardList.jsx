import { Trash2 } from 'lucide-react';
import Card from '../ui/Card';

const CardList = ({ cards, onDelete }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {cards.length === 0 ? (
        <div className="col-span-full text-center text-base-content/50">
          No cards found
        </div>
      ) : (
        cards.map((card) => (
          <Card key={card._id}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-base-content/70">Card ID</p>
                <p className="font-mono font-bold">{card.id_card}</p>
              </div>
              <button
                onClick={() => onDelete(card._id)}
                className="p-2 rounded-full hover:bg-error/10 text-error"
                title="Delete card"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </Card>
        ))
      )}
    </div>
  );
};

export default CardList;
