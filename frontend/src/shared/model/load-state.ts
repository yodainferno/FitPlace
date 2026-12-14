type LoadingType = { state: 'loading' };
type ErrorType = {
  state: 'error';
  status?: number;
  meta?: string;
};
type SuccessType<T> = { state: 'success'; data: T };

export type LoadState<T> = LoadingType | ErrorType | SuccessType<T>;

export const LoadingState: LoadingType = { state: 'loading' };

export function createErrorState({
  status,
  meta,
}: {
  status?: number;
  meta?: string;
}): ErrorType {
  return { state: 'error', status, meta };
}
export function createSuccessState<T>(data: T): SuccessType<T> {
  return { state: 'success', data };
}
