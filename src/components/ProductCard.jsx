// src/components/ProductCard.jsx
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      {product.imageUrl ? (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-40 object-cover bg-gray-100"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/150?text=Sin+Imagen";
          }}
        />
      ) : (
        <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-500">
          Sin imagen
        </div>
      )}
      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
          {product.description}
        </p>
        <p className="mt-2 font-bold text-green-600">
          ${product.price.toFixed(2)}
        </p>
        <p className="text-sm text-gray-500">Stock: {product.stock}</p>
      </div>
    </div>
  );
}
