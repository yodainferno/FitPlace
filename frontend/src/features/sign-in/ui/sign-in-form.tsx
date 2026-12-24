'use client';

import { useId, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { LogIn } from 'lucide-react';
import { authClient } from '@/src/shared/lib/auth-client';

type SignInStatus = 'idle' | 'pending' | 'error' | 'success';

export function SignInForm({ target }: { target: string }) {
  const [status, setStatus] = useState<SignInStatus>('idle');
  const [message, setMessage] = useState('');
  const messageId = useId();
  const isPending = status === 'pending';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');
    if (typeof email !== 'string' || typeof password !== 'string') return;

    setStatus('pending');
    setMessage('');
    try {
      const { error } = await authClient.signIn.email({
        email: email.trim(),
        password,
      });
      if (error) {
        setStatus('error');
        setMessage(
          error.status === 401
            ? 'Неверный email или пароль.'
            : error.status === 429
              ? 'Слишком много попыток. Попробуйте позже.'
              : 'Не удалось войти. Попробуйте ещё раз.',
        );
        return;
      }
      setStatus('success');
      window.location.replace(target);
      setMessage('Вы вошли в аккаунт.');
    } catch {
      setStatus('error');
      setMessage('Не удалось связаться с сервером. Попробуйте ещё раз.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Вход в аккаунт"
      aria-busy={isPending}
      className="space-y-4"
    >
      <label className="block space-y-2">
        <span className="text-sm font-medium">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          readOnly={isPending}
          aria-describedby={status === 'error' ? messageId : undefined}
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary"
        />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-medium">Пароль</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          readOnly={isPending}
          aria-describedby={status === 'error' ? messageId : undefined}
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary"
        />
      </label>
      {message ? (
        <p
          id={messageId}
          role={status === 'error' ? 'alert' : 'status'}
          className="text-sm"
        >
          {message}
        </p>
      ) : null}
      {status === 'success' ? (
        <Link href={target} className="inline-block text-sm text-primary">
          Продолжить
        </Link>
      ) : (
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogIn size={16} aria-hidden="true" />
          {isPending ? 'Входим…' : 'Войти'}
        </button>
      )}
    </form>
  );
}
