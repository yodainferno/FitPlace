import { type LoadState, createSuccessState } from '@/src/shared/model';
import { createErrorState } from '@/src/shared/model/load-state';

export async function requestJson<T>({
  path,
  method = 'GET',
  body,
  modifyUrl = (url: URL) => url,
  checkResponseSchema,
  revalidate,
  tags,
}: {
  path: string;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  modifyUrl?: (url: URL) => URL;
  checkResponseSchema: (data: unknown) => T;
  revalidate?: number;
  tags?: string[];
}): Promise<LoadState<T>> {
  try {
    // получение и проверка baseUrl
    const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_URL;
    if (!baseUrl) {
      throw new Error('NEXT_PUBLIC_MOCK_API_URL is not configured');
    }

    // заполнение Url
    const url = modifyUrl(new URL(`${baseUrl}${path}`));

    // запрос
    const response = await fetch(url, {
      method,
      headers:
        body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: revalidate ? undefined : 'no-store',
      next: {
        revalidate: revalidate,
        tags: tags,
      },
      signal: AbortSignal.timeout(10_000),
    });

    // проверка на ошибку
    if (!response.ok) {
      return createErrorState({ status: response.status });
    }

    // если нет ошибки - success возврат
    const data: unknown = await response.json();

    return createSuccessState(checkResponseSchema(data));
  } catch (error) {
    // Ответа могло не быть: сеть, timeout.
    // Здесь также окажутся ошибки JSON и валидации.
    return createErrorState({ meta: (error ?? '').toString() });
  }
}
