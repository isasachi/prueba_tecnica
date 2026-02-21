import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/auth.store';
import { Button } from '../atoms/Button';
import logo from '../../assets/logo.jpeg';

export function Header() {
  const { user, isAuthenticated, signout } = useAuthStore();
  const navigate = useNavigate();

  const handleSignout = () => {
    signout();
    navigate('/signin');
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="h-10 w-auto" />
        </Link>
        <div className="flex items-center gap-4">
          {isAuthenticated && user ? (
            <>
              <span className="text-sm text-gray-600">
                {user.rol === 0 ? 'Logueado como Administrator' : `Logueado como Usuario Deportivo - ${user.name}`}
              </span>
              <Button variant="secondary" onClick={handleSignout}>
                Cerrar Sesion
              </Button>
            </>
          ) : (
            <div className="flex gap-2">
              <Link to="/signin">
                <Button variant="secondary">Iniciar Sesion</Button>
              </Link>
              <Link to="/signup">
                <Button>Registrarse</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
