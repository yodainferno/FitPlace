type RequestApiOptions<T> = {
  path: `/${string}`;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
  checkResponseSchema: (data: unknown) => T;
};

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function requestApi<T>({
  path,
  method = 'GET',
  body,
  signal,
  checkResponseSchema,
}: RequestApiOptions<T>): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method,
    signal,
    headers:
      body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    const message =
      typeof error?.message === 'string'
        ? error.message
        : `HTTP ${response.status}`;
    throw new ApiError(response.status, message);
  }

  return checkResponseSchema(await response.json());
}
