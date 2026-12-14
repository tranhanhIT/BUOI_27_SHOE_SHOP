import React from 'react';
export default function ProductImage({ item }) {
  return <img key={item.id} src={item.image.replace(/^http:/, 'https:')} alt={item.name} className="h-48 w-full object-contain" onError={e => { e.currentTarget.onerror = null; e.currentTarget.style.visibility = 'hidden'; e.currentTarget.parentElement.style.background = '#f1f5f9'; }} />;
}
