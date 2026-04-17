import ShopCard from './ShopCard';
import type { Product } from './Store';

type CardsViewProps = {
  cards: Product[];
};

const CardsView = ({ cards }: CardsViewProps) => {
  return (
    <div className="cards-view">
      {cards.map((item) => (
        <ShopCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default CardsView;
