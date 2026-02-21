import { Input } from '../atoms/Input';
import { PasswordInput } from '../atoms/PasswordInput';
import { Label } from '../atoms/Label';
import type { UseFormRegister, FieldValues, Path } from 'react-hook-form';

interface FormFieldProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  type?: string;
  error?: string;
  placeholder?: string;
  register: UseFormRegister<T>;
}

export function FormField<T extends FieldValues>({
  label,
  name,
  type = 'text',
  error,
  placeholder,
  register,
}: FormFieldProps<T>) {
  if (type === 'password') {
    return (
      <div>
        <Label htmlFor={name}>{label}</Label>
        <PasswordInput
          id={name}
          error={error}
          placeholder={placeholder}
          {...register(name)}
        />
      </div>
    );
  }

  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        type={type}
        error={error}
        placeholder={placeholder}
        {...register(name)}
      />
    </div>
  );
}
