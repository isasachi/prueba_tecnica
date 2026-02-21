import type { User } from '../../types';

interface UsersTableProps {
  users: User[];
  loading: boolean;
}

export function UsersTable({ users, loading }: UsersTableProps) {
  if (loading) {
    return <p className="text-gray-500">Cargando usuarios...</p>;
  }

  if (users.length === 0) {
    return <p className="text-gray-500">No hay usuarios registrados.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Nombre</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Apellido</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Telefono</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Pais</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-900">{user.name}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{user.lastname}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{user.email}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{user.phone}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{user.country}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
