import { useEffect } from 'react';
import { useUsersStore } from '../stores/users.store';
import { useProductsStore } from '../stores/products.store';
import { UsersTable } from '../components/organisms/UsersTable';
import { ProductsSection } from '../components/organisms/ProductsSection';

export function DashboardPage() {
  const { users, loading: usersLoading, fetchUsers } = useUsersStore();
  const { products, loading: productsLoading, fetchProducts } = useProductsStore();

  useEffect(() => {
    fetchUsers();
    fetchProducts();
  }, [fetchUsers, fetchProducts]);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mt-20 mb-15">
        <h1 className="text-8xl font-semibold mb-6">Hola, Bienvenido a</h1>
        <h2 className="text-8xl text-[#F09828] font-semibold">T-MONEY</h2>
      </div>
      
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Usuarios Registrados</h2>
        <UsersTable users={users} loading={usersLoading} />
      </section>

      <section>
        <ProductsSection products={products} loading={productsLoading} />
      </section>
    </div>
  );
}
