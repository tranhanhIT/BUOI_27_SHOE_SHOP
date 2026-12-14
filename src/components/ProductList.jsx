import React, { Component } from 'react';
import ProductItem from './ProductItem';
export default class ProductList extends Component {
  render() {
    return <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {this.props.productsData.map(product => <ProductItem key={product.id} item={product} setStateModal={this.props.setStateModal} />)}
    </div>;
  }
}
