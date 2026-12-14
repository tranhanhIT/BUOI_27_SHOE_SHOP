import React, { Component } from 'react';
import ProductImage from './ProductImage';
export default class Modal extends Component {
  dialog = React.createRef();
  componentDidUpdate() {
    const dialog = this.dialog.current;
    if (this.props.content && !dialog.open) dialog.showModal();
    if (!this.props.content && dialog.open) dialog.close();
  }
  render() {
    const { content, onClose } = this.props;
    return <dialog ref={this.dialog} onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === e.currentTarget) onClose(); }} className="m-auto w-[92%] max-w-2xl rounded-xl p-0 backdrop:bg-black/60" aria-labelledby="modal-title">
      {content && <div className="p-6"><div className="flex items-center justify-between gap-4"><h2 id="modal-title" className="text-xl font-bold">{content.name}</h2><button autoFocus onClick={onClose} aria-label="Close" className="text-2xl">×</button></div><div className="mt-4 grid gap-5 sm:grid-cols-2"><div><ProductImage item={content}/></div><div className="space-y-3"><p className="text-xl font-bold">${content.price}</p><p>Quantity: {content.quantity}</p><p>{content.shortDescription}</p><p className="text-sm text-slate-600">{content.description}</p></div></div><button onClick={onClose} className="mt-5 rounded bg-slate-900 px-4 py-2 text-white">Close</button></div>}
    </dialog>;
  }
}
