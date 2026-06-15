import type {AsyncState} from "@/context/App/app.types.ts";

export const setSuccess = <T>(state: AsyncState<T>, data: T) => ({
  ...state,
  isLoading: false,
  isLoaded: true,
  isError: false,
  errorMessage: '',
  data,
});

export const setLoading = <T>(state: AsyncState<T>) => ({
  ...state,
  isLoading: true,
  isError: false,
  errorMessage: '',
});

export const setError = <T>(state: AsyncState<T>, message: string) => ({
  ...state,
  isLoading: false,
  isError: true,
  errorMessage: message,
});
