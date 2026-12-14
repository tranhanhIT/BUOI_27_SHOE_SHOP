import React, { Component } from 'react';
import ProductImage from './ProductImage';
export default class ProductItem extends Component {
  render() {
    const { item, setStateModal } = this.props;
    return <article className="flex flex-col rounded-lg border bg-white p-4 shadow-sm">
      <button type="button" onClick={() => setStateModal(item)} aria-label={`View ${item.name}`}><ProductImage item={item} /></button>
      <h2 className="mt-3 font-semibold">{item.name}</h2><p className="mb-4">${item.price}</p>
      <button type="button" className="mt-auto rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700" onClick={() => setStateModal(item)}>View details</button>
    </article>;
  }
}
