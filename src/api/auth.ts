// src/api/auth.ts
export interface SignInPayload {
  email: string;
  password: string;
}

export interface SignUpPayload {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: { id: string; name: string; email: string };
}

export async function signIn(payload: SignInPayload): Promise<AuthResponse> {
  // TODO: replace body with: const { data } = await apiClient.post<AuthResponse>('/auth/sign-in', payload); return data;
  console.log('[auth.signIn] placeholder called', payload);
  return { token: 'placeholder-token', user: { id: '1', name: 'User', email: payload.email } };
}

export async function signUp(payload: SignUpPayload): Promise<AuthResponse> {
  // TODO: replace body with: const { data } = await apiClient.post<AuthResponse>('/auth/sign-up', payload); return data;
  console.log('[auth.signUp] placeholder called', payload);
  return { token: 'placeholder-token', user: { id: '1', name: payload.name, email: payload.email } };
}
