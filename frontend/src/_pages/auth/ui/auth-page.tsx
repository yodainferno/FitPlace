'use client';

import { useState } from 'react';
import { SignInForm } from '@/src/features/sign-in';
import { SignUpForm } from '@/src/features/sign-up';

export function AuthPage({ target }: { target: string }) {
  const [register, setRegister] = useState(false);
  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-5 py-7 map:px-8">
      <div className="mx-auto w-full max-w-sm space-y-6">
        <h1 className="text-2xl font-semibold">
          {register ? 'Регистрация' : 'Вход'}
        </h1>
        {register ? (
          <SignUpForm target={target} />
        ) : (
          <SignInForm target={target} />
        )}
        <button
          type="button"
          className="text-sm text-primary hover:underline"
          onClick={() => setRegister(!register)}
        >
          {register ? 'Уже есть аккаунт? Войти' : 'Создать аккаунт'}
        </button>
      </div>
    </main>
  );
}
