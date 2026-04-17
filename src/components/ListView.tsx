import ShopItem from './ShopItem';
import type { Product } from './Store';

type ListViewProps = {
  items: Product[];
};

const ListView = ({ items }: ListViewProps) => {
  return (
    <div className="list-view">
      {items.map((item) => (
        <ShopItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default ListView;
