import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AuthFormLayout } from '../components/organisms/AuthFormLayout';
import { FormField } from '../components/molecules/FormField';
import { Button } from '../components/atoms/Button';
import { Label } from '../components/atoms/Label';
import { Select } from '../components/atoms/Select';
import { PasswordInput } from '../components/atoms/PasswordInput';
import { authService } from '../services/auth.service';
import { signupSchema } from '../utils/validators';
import type { SignupFormData } from '../utils/validators';
import type { AxiosError } from 'axios';

const countries = [
  { value: '', label: 'Selecciona un pais' },
  { value: 'Espana', label: 'Espana' },
  { value: 'Mexico', label: 'Mexico' },
  { value: 'Argentina', label: 'Argentina' },
  { value: 'Colombia', label: 'Colombia' },
  { value: 'Chile', label: 'Chile' },
  { value: 'Peru', label: 'Peru' },
  { value: 'Otro', label: 'Otro' },
];

const genders = [
  { value: '', label: 'Selecciona genero' },
  { value: 'male', label: 'Masculino' },
  { value: 'female', label: 'Femenino' },
  { value: 'other', label: 'Otro' },
];

export function SignupPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      await authService.signup(data);
      toast.success('Cuenta creada exitosamente');
      navigate('/signin');
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string; details?: Array<{ message: string }> }>;
      const message = axiosError.response?.data?.message || 
        axiosError.response?.data?.details?.[0]?.message ||
        'Error al crear cuenta';
      toast.error(message);
    }
  };

  return (
    <AuthFormLayout
      title="CREA UNA CUENTA"
      subtitle="Empieza a rentabilizar ahora!"
      footerText="Ya tienes una cuenta?"
      footerLink="/signin"
      footerLinkText="Inicia Sesion!"
      wide
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <FormField
            label="Nombre"
            name="name"
            error={errors.name?.message}
            placeholder="Juan"
            register={register}
          />
          <FormField
            label="Apellido"
            name="lastname"
            error={errors.lastname?.message}
            placeholder="Perez"
            register={register}
          />
          <FormField
            label="Correo Electronico"
            name="email"
            type="email"
            error={errors.email?.message}
            placeholder="juan@ejemplo.com"
            register={register}
          />
          <FormField
            label="Telefono"
            name="phone"
            error={errors.phone?.message}
            placeholder="123456789"
            register={register}
          />
          <FormField
            label="Documento"
            name="document"
            error={errors.document?.message}
            placeholder="AB123456"
            register={register}
          />
          <div>
            <Label htmlFor="country">Pais</Label>
            <Select
              id="country"
              options={countries}
              error={errors.country?.message}
              {...register('country')}
            />
          </div>
          <FormField
            label="Fecha de Registro"
            name="date_register"
            type="date"
            error={errors.date_register?.message}
            register={register}
          />
          <div>
            <Label htmlFor="gender">Genero</Label>
            <Select
              id="gender"
              options={genders}
              error={errors.gender?.message}
              {...register('gender')}
            />
          </div>
          <div>
            <Label htmlFor="password">Contrasena</Label>
            <PasswordInput
              id="password"
              error={errors.password?.message}
              placeholder="Minimo 8 caracteres"
              {...register('password')}
            />
          </div>
          <div>
            <Label htmlFor="password_confirm">Confirmar Contrasena</Label>
            <PasswordInput
              id="password_confirm"
              error={errors.password_confirm?.message}
              placeholder="Repetir contrasena"
              {...register('password_confirm')}
            />
          </div>
        </div>
        <p className="text-xs text-center text-[#6B7280] pt-2">
          Al registrarte, aceptas nuestros terminos y condiciones.
        </p>
        <div className="pt-2">
          <Button type="submit" loading={isSubmitting} className="w-full">
            CONTINUAR
          </Button>
        </div>
      </form>
    </AuthFormLayout>
  );
}
