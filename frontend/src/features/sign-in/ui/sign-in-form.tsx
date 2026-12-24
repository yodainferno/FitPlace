'use client';

import { useId, useState, type FormEvent } from 'react';
import { FormField } from '@/src/shared/ui/form-field';
import { LogIn, User, Shield } from 'lucide-react';
import { authClient } from '@/src/shared/lib/auth-client';

type SignInStatus = 'idle' | 'pending' | 'error' | 'success';

export function SignInForm({ target }: { target: string }) {
  const [status, setStatus] = useState<SignInStatus>('idle');
  const [message, setMessage] = useState('');
  const messageId = useId();
  const isPending = status === 'pending' || status === 'success';

  function selectAccount(
    form: HTMLFormElement | null,
    email: string,
    demoPassword = '',
  ) {
    const login = form?.elements.namedItem('email');
    const password = form?.elements.namedItem('password');
    if (
      !(login instanceof HTMLInputElement) ||
      !(password instanceof HTMLInputElement)
    )
      return;
    login.value = email;
    password.value = demoPassword;
    setStatus('idle');
    setMessage('');
    password.focus();
  }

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
      {process.env.NODE_ENV === 'development' && (
        <fieldset disabled={isPending} className="space-y-2">
          <legend className="text-xs text-muted-foreground">
            Тестовые аккаунты
          </legend>
          <div className="flex flex-wrap gap-2">
            {[
              {
                label: 'Пользователь',
                email: 'user@fitplace.test',
                password: process.env.NEXT_PUBLIC_DEMO_USER_PASSWORD,
                icon: User,
              },
              {
                label: 'Модератор',
                email: 'moderator@fitplace.test',
                password: process.env.NEXT_PUBLIC_DEMO_MODERATOR_PASSWORD,
                icon: Shield,
              },
            ].map(({ label, email, password, icon: Icon }) => (
              <button
                key={email}
                type="button"
                className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm hover:bg-surface disabled:opacity-50"
                onClick={(event) =>
                  selectAccount(event.currentTarget.form, email, password)
                }
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </fieldset>
      )}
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
        autoComplete="current-password"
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
          <LogIn size={16} aria-hidden="true" />
          {isPending ? 'Входим…' : 'Войти'}
        </button>
      )}
    </form>
  );
}
