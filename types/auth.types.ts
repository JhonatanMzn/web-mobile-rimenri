import type { AuthUser } from 'aws-amplify/auth';

/**
 * Tipo para el estado de autenticación
 */
export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

/**
 * Tipo para las credenciales de registro/login
 */
export interface AuthCredentials {
  email: string;
  password: string;
}

/**
 * Tipo para la verificación de cuenta
 */
export interface VerificationData {
  email: string;
  code: string;
}

