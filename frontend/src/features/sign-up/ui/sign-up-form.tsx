'use client';

import { useId, useState, type FormEvent } from 'react';
import { FormField } from '@/src/shared/ui/form-field';
import { UserPlus } from 'lucide-react';
import { authClient } from '@/src/shared/lib/auth-client';

type SignUpStatus = 'idle' | 'pending' | 'error' | 'success';

export function SignUpForm({ target }: { target: string }) {
  const [status, setStatus] = useState<SignUpStatus>('idle');
  const [message, setMessage] = useState('');
  const messageId = useId();
  const isPending = status === 'pending' || status === 'success';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;

    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const passwordRepeat = formData.get('password_repeat');

    if (typeof email !== 'string' || typeof password !== 'string') return;

    if (typeof name !== 'string' || !name.trim()) {
      setStatus('error');
      setMessage('Введите имя.');
      return;
    }
    if (password !== passwordRepeat) {
      setStatus('error');
      setMessage('Пароли не совпадают.');
      return;
    }

    setStatus('pending');
    setMessage('');
    try {
      const { error } = await authClient.signUp.email({
        email: email.trim(),
        name: name.trim(),
        password,
      });
      if (error) {
        setStatus('error');
        setMessage(
          error.status === 429
            ? 'Слишком много попыток. Попробуйте позже.'
            : 'Не удалось создать аккаунт. Проверьте данные.',
        );
        return;
      }
      setStatus('success');
      window.location.replace(target);
      setMessage('Вы создали аккаунт.');
    } catch {
      setStatus('error');
      setMessage('Не удалось связаться с сервером. Попробуйте ещё раз.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Регистрация"
      aria-busy={isPending}
      className="space-y-4"
    >
      <FormField
        label="Имя"
        name="name"
        autoComplete="name"
        required
        readOnly={isPending}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="username"
        required
        readOnly={isPending}
        aria-describedby={status === 'error' ? messageId : undefined}
      />
      <FormField
        label="Пароль"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
        readOnly={isPending}
        aria-describedby={status === 'error' ? messageId : undefined}
      />

      <FormField
        label="Пароль (повторите)"
        name="password_repeat"
        type="password"
        autoComplete="new-password"
        required
        readOnly={isPending}
        aria-describedby={status === 'error' ? messageId : undefined}
      />
      {message ? (
        <p
          id={messageId}
          role={status === 'error' ? 'alert' : 'status'}
          className="text-sm"
        >
          {message}
        </p>
      ) : null}
      {status !== 'success' && (
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          <UserPlus size={16} aria-hidden="true" />
          {isPending ? 'Создаём аккаунт…' : 'Зарегистрироваться'}
        </button>
      )}
    </form>
  );
}
