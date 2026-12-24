'use client';

import { useId, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { LogIn } from 'lucide-react';
import { authClient } from '@/src/shared/lib/auth-client';

type SignInStatus = 'idle' | 'pending' | 'error' | 'success';

export function SignUpForm({ target }: { target: string }) {
  const [status, setStatus] = useState<SignInStatus>('idle');
  const [message, setMessage] = useState('');
  const messageId = useId();
  const isPending = status === 'pending';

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
      <label className="block space-y-2">
        <span className="text-sm font-medium">Имя</span>
        <input
          name="name"
          autoComplete="name"
          required
          readOnly={isPending}
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary"
        />
      </label>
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
          autoComplete="new-password"
          minLength={8}
          required
          readOnly={isPending}
          aria-describedby={status === 'error' ? messageId : undefined}
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary"
        />
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium">Пароль (повторите)</span>
        <input
          name="password_repeat"
          type="password"
          autoComplete="new-password"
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
          {isPending ? 'Создаём аккаунт…' : 'Зарегистрироваться'}
        </button>
      )}
    </form>
  );
}
