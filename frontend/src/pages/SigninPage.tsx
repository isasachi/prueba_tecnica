import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AuthFormLayout } from '../components/organisms/AuthFormLayout';
import { FormField } from '../components/molecules/FormField';
import { Button } from '../components/atoms/Button';
import { useAuthStore } from '../stores/auth.store';
import { authService } from '../services/auth.service';
import { signinSchema } from '../utils/validators';
import type { SigninFormData } from '../utils/validators';
import type { AxiosError } from 'axios';

export function SigninPage() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
  });

  const onSubmit = async (data: SigninFormData) => {
    try {
      const response = await authService.signin(data);
      const { token, user, redirectTo } = response.data;
      
      setAuth(token, user);
      
      if (user.rol === 0) {
        toast.success('Logueado como Administrator');
      } else {
        toast.success(`Logueado como Usuario Deportivo - ${user.name}`);
      }
      
      if (redirectTo) {
        navigate(redirectTo);
      } else {
        navigate('/');
      }
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError.response?.data?.message || 'Credenciales invalidas';
      toast.error(message);
    }
  };

  return (
    <AuthFormLayout
      title="BIENVENIDO"
      subtitle="Nos alegra que estes de regreso!"
      footerText="No tienes una cuenta?"
      footerLink="/signup"
      footerLinkText="Registrate!"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          label="Correo Electronico"
          name="email"
          type="email"
          error={errors.email?.message}
          placeholder="tu@email.com"
          register={register}
        />
        <FormField
          label="Contrasena"
          name="password"
          type="password"
          error={errors.password?.message}
          placeholder="Tu contrasena"
          register={register}
        />
        <div className="text-right">
          <Link to="/forgot-password" className="text-sm text-[#6B7280] hover:text-[#F09828]">
            Has olvidado tu contrasena?
          </Link>
        </div>
        <div className="pt-2">
          <Button type="submit" loading={isSubmitting} className="w-full">
            CONTINUAR
          </Button>
        </div>
      </form>
    </AuthFormLayout>
  );
}
