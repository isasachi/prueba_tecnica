import { Card } from '../atoms/Card';
import { Button } from '../atoms/Button';
import type { Product } from '../../types';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onUpdate: (id: number, data: { name: string; price: number; brand: string }) => Promise<boolean>;
  onDelete: (id: number) => Promise<boolean>;
}

export function ProductCard({ product, onUpdate, onDelete }: ProductCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price.toString());
  const [brand, setBrand] = useState(product.brand);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    const success = await onUpdate(product.id, {
      name,
      price: parseFloat(price),
      brand,
    });
    setLoading(false);
    if (success) setIsEditing(false);
  };

  const handleDelete = async () => {
    if (confirm('Eliminar este producto?')) {
      setLoading(true);
      await onDelete(product.id);
      setLoading(false);
    }
  };

  if (isEditing) {
    return (
      <Card className="border-2 border-blue-500">
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium">Nombre</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Precio</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Marca</label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleUpdate} loading={loading}>
              Guardar
            </Button>
            <Button variant="secondary" onClick={() => setIsEditing(false)}>
              Cancelar
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">{product.name}</h3>
          <p className="text-gray-600">Marca: {product.brand}</p>
          <p className="text-blue-600 font-bold mt-2">${product.price.toFixed(2)}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setIsEditing(true)}>
            Editar
          </Button>
          <Button variant="danger" onClick={handleDelete} loading={loading}>
            Eliminar
          </Button>
        </div>
      </div>
    </Card>
  );
}
