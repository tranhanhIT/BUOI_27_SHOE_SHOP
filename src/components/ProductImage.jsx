import React from 'react';

export default function ProductImage({ item }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}${item.image}`}
      alt={item.name}
      className="h-48 w-full object-contain"
    />
  );
}
