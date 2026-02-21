import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store';
import { Button } from '../components/atoms/Button';
import logo from '../assets/logo.jpeg';

export function HomePage() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <div className="min-h-screen bg-[#F0F0F0]">
      <div className="max-w-4xl mx-auto p-6 text-center py-20">
        <div className="flex justify-center mb-8">
          <img src={logo} alt="Logo" className="h-20 w-auto object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-[#001048] mb-4">Bienvenido a Sports API</h1>
        {isAuthenticated ? (
          <div className="space-y-6">
            <p className="text-[#6B7280] text-lg">
              Hola, {user?.name}! Estas logueado como{' '}
              <span className="text-[#F09828] font-semibold">
                {user?.rol === 0 ? 'Administrator' : 'Usuario Deportivo'}
              </span>.
            </p>
            {user?.rol === 0 && (
              <Link to="/dashboard">
                <Button>Ir al Dashboard</Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-[#6B7280] text-lg">
              Inicia sesion o registrate para acceder a la plataforma.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link to="/signin">
                <Button>Iniciar Sesion</Button>
              </Link>
              <Link to="/signup">
                <Button variant="secondary">Registrarse</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
