import React, { Component } from 'react';
import products from '../data.json';
import ProductList from './ProductList';
import Modal from './Modal';
export default class ShoesStore extends Component {
  state = { productDetail: null };
  // Component cha quản lý sản phẩm đang được chọn.
  setStateModal = (product) => this.setState({ productDetail: product });
  render() {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="bg-slate-900 py-5 text-center text-2xl font-bold text-white">SHOES STORE</header>
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-5 md:flex-row">
          <nav className="flex gap-4 md:w-40 md:flex-col"><a href="#home">Home</a><a href="#shop">Shop</a></nav>
          <section id="home" className="min-w-0 flex-1"><h1 id="shop" className="mb-6 text-center text-3xl font-semibold">Shoes shop</h1>
            <ProductList productsData={products} setStateModal={this.setStateModal} />
          </section>
        </main>
        <footer className="mt-auto bg-slate-900 py-4 text-center text-white"><p className="font-semibold">Học viên: Trần Văn Hạnh</p><p className="text-sm text-slate-300">CyberSoft – ReactJS – Props, State &amp; Modal</p></footer>
        <Modal content={this.state.productDetail} onClose={() => this.setStateModal(null)} />
      </div>
    );
  }
}
