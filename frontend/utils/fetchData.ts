import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

const getServerHost = () => {
  const host =
    Platform.OS === 'web'
      ? globalThis.location?.hostname
      : Constants.expoConfig?.hostUri?.split(':')[0];
  return host || 'localhost';
};

export const API_URL =
  process.env.EXPO_PUBLIC_API_URL || `http://${getServerHost()}:8888`;

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export const getErrorMessage = (error: unknown) =>
  error instanceof ApiError
    ? error.message
    : 'Could not reach the server. Please try again.';

let handleUnauthorized = () => {};

export const onUnauthorized = (handler: () => void) => {
  handleUnauthorized = handler;
};

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

export const fetchData = async <T = unknown>(
  endpoint: string,
  method: Method = 'GET',
  body?: object,
): Promise<T> => {
  const token = await AsyncStorage.getItem('token');
  const response = await fetch(`${API_URL}/${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && token) handleUnauthorized();
    throw new ApiError(
      response.status,
      data?.error ?? `Request failed (${response.status})`,
    );
  }
  return data;
};
