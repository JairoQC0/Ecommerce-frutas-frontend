// src/pages/AdminDashboard.jsx
import { useState, useEffect } from "react";
import api from "../services/api";
import AdminProductForm from "../components/AdminProductForm";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      alert("Error al cargar productos: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      alert("Error al eliminar: " + error.message);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleFormSuccess = () => {
    setEditingProduct(null);
    fetchProducts(); // Recargar lista
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Panel de Administración</h1>

      <AdminProductForm
        product={editingProduct}
        onSuccess={handleFormSuccess}
        onCancel={() => setEditingProduct(null)}
      />

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Productos</h2>
        {loading ? (
          <p>Cargando...</p>
        ) : (
          <div className="space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="border p-4 rounded flex justify-between items-start"
              >
                <div>
                  {product.imageUrl && (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded mr-4 inline-block"
                    />
                  )}
                  <span className="font-medium">{product.name}</span> – $
                  {product.price} (Stock: {product.stock})
                </div>
                <div>
                  <button
                    onClick={() => handleEdit(product)}
                    className="text-blue-600 hover:underline mr-3"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="text-red-600 hover:underline"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
