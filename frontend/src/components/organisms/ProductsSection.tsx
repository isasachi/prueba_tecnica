import { useState } from 'react';
import { Button } from '../atoms/Button';
import { Card } from '../atoms/Card';
import { ProductCard } from '../molecules/ProductCard';
import type { Product } from '../../types';
import { useProductsStore } from '../../stores/products.store';
import toast from 'react-hot-toast';

interface ProductsSectionProps {
  products: Product[];
  loading: boolean;
}

export function ProductsSection({ products, loading }: ProductsSectionProps) {
  const { createProduct, updateProduct, deleteProduct } = useProductsStore();
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    brand: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.brand) {
      toast.error('Todos los campos son requeridos');
      return;
    }
    if (parseFloat(formData.price) < 0) {
      toast.error('El precio debe ser mayor o igual a 0');
      return;
    }
    setFormLoading(true);
    const success = await createProduct({
      name: formData.name,
      price: parseFloat(formData.price),
      brand: formData.brand,
    });
    setFormLoading(false);
    if (success) {
      toast.success('Producto creado exitosamente');
      setFormData({ name: '', price: '', brand: '' });
      setShowForm(false);
    }
  };

  const handleUpdate = async (id: number, data: { name: string; price: number; brand: string }) => {
    const success = await updateProduct(id, data);
    if (success) toast.success('Producto actualizado');
    return success;
  };

  const handleDelete = async (id: number) => {
    const success = await deleteProduct(id);
    if (success) toast.success('Producto eliminado');
    return success;
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Productos Deportivos</h2>
        <Button variant='product' loading={showForm} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'x' : '+'}
        </Button>
      </div>

      {showForm && (
        <Card className="mb-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nombre</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                placeholder="Nombre del producto"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Precio</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Marca</label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                placeholder="Marca del producto"
              />
            </div>
            <Button type="submit" loading={formLoading}>
              Crear
            </Button>
          </form>
        </Card>
      )}

      {loading ? (
        <p className="text-gray-500">Cargando productos...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-500">No hay productos registrados.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
