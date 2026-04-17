import type { Product } from './Store';

type ShopItemProps = {
  item: Product;
};

const ShopItem = ({ item }: ShopItemProps) => {
  const backgroundImage: React.CSSProperties = {
    backgroundImage: `url(${item.img})`,
  };

  return (
    <div className="shop-item">
      <div className="img" style={backgroundImage}></div>
      <div className="name">{item.name}</div>
      <div className="color">{item.color}</div>
      <div className="price">${item.price}</div>
      <button>
        <span>Add to cart</span>
      </button>
    </div>
  );
};

export default ShopItem;
