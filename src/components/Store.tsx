import { Component } from 'react';
import IconSwitch from './IconSwitch';
import ListView from './ListView';
import CardsView from './CardsView';

export type Product = {
  id: number;
  img: string;
  name: string;
  color: string;
  price: string;
};

const productsData: Product[] = [
  {
    id: 0,
    name: 'Nike Metcon 2',
    price: '130',
    color: 'red',
    img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/1.jpg',
  },
  {
    id: 1,
    name: 'Nike Metcon 2',
    price: '130',
    color: 'green',
    img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/2.jpg',
  },
  {
    id: 2,
    name: 'Nike Metcon 2',
    price: '130',
    color: 'blue',
    img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/3.jpg',
  },
  {
    id: 3,
    name: 'Nike Metcon 2',
    price: '130',
    color: 'black',
    img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/4.jpg',
  },
  {
    id: 4,
    name: 'Nike free run',
    price: '170',
    color: 'black',
    img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/7.jpg',
  },
  {
    id: 5,
    name: 'Nike Metcon 3',
    price: '150',
    color: 'green',
    img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/5.jpg',
  },
];

type StoreState = {
  icon: 'view_list' | 'view_module';
};

export class Store extends Component {
  products: Product[] = productsData;
  state: StoreState = { icon: 'view_list' };

  handleClick = () => {
    this.setState((prev: StoreState) => ({
      icon: prev.icon === 'view_list' ? 'view_module' : 'view_list',
    }));
  };

  render() {
    const products = this.products;

    return (
      <div className="content-wrapper">
        <div className="switch-container">
          <IconSwitch icon={this.state.icon} onSwitch={this.handleClick} />
        </div>
        {this.state.icon === 'view_list' ? (
          <ListView items={products} />
        ) : (
          <CardsView cards={products} />
        )}
      </div>
    );
  }
}
