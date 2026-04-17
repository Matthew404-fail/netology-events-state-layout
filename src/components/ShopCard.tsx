import type { Product } from './Store';

type ShopCardProps = {
  item: Product;
};

const ShopCard = ({ item }: ShopCardProps) => {
  const backgroundImage: React.CSSProperties = {
    backgroundImage: `url(${item.img})`,
  };

  return (
    <div className="shop-card" style={backgroundImage}>
      <div className="name-container">
        <div className="name">{item.name}</div>
        <div className="color">{item.color}</div>
      </div>
      <div className="button-container">
        <div className="price">${item.price}</div>
        <button>
          <span>Add to cart</span>
        </button>
      </div>
    </div>
  );
};

export default ShopCard;
