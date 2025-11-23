import type { AuthUser } from 'aws-amplify/auth';
import { useEffect, useState } from 'react';
import { AuthService } from '../services/authService';
import type { AuthCredentials, VerificationData } from '../types/auth.types';

/**
 * Hook personalizado para manejar el estado de autenticación
 * Proporciona funciones y estado para registro, login, verificación y logout
 */
export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [email, setEmail] = useState('');

  // Verificar estado de autenticación al montar el componente
  useEffect(() => {
    checkAuthStatus();
  }, []);

  /**
   * Verifica si hay una sesión activa
   */
  const checkAuthStatus = async () => {
    try {
      setIsLoading(true);
      const { user: currentUser, isAuthenticated: isAuth } = await AuthService.checkAuthStatus();
      
      setUser(currentUser);
      setIsAuthenticated(isAuth);
    } catch (error) {
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Registra un nuevo usuario
   */
  const handleSignUp = async (credentials: AuthCredentials) => {
    try {
      const result = await AuthService.signUp(credentials);
      
      if (result.nextStep.signUpStep === 'CONFIRM_SIGN_UP') {
        setEmail(credentials.email);
        setNeedsVerification(true);
        return { success: true, needsVerification: true };
      }
      
      return { success: true, needsVerification: false };
    } catch (error: any) {
      throw new Error(error.message || 'Error al registrarse');
    }
  };

  /**
   * Verifica la cuenta del usuario con el código de verificación
   */
  const handleConfirmSignUp = async (verificationData: VerificationData) => {
    try {
      await AuthService.confirmSignUp(verificationData);
      setNeedsVerification(false);
      return { success: true };
    } catch (error: any) {
      throw new Error(error.message || 'Código de verificación inválido');
    }
  };

  /**
   * Inicia sesión con email y contraseña
   */
  const handleSignIn = async (credentials: AuthCredentials) => {
    try {
      const currentUser = await AuthService.signIn(credentials);
      setUser(currentUser);
      setIsAuthenticated(true);
      return { success: true, user: currentUser };
    } catch (error: any) {
      // Log del error para depuración
      console.error('Error en handleSignIn:', error);
      
      // Si el error tiene un mensaje específico, usarlo; si no, mensaje genérico
      const errorMessage = error?.message || error?.toString() || 'Error desconocido al iniciar sesión';
      throw new Error(errorMessage);
    }
  };

  /**
   * Cierra la sesión del usuario
   */
  const handleSignOut = async () => {
    try {
      await AuthService.signOut();
      setUser(null);
      setIsAuthenticated(false);
      setEmail('');
      setNeedsVerification(false);
    } catch (error: any) {
      throw new Error(error.message || 'Error al cerrar sesión');
    }
  };

  return {
    // Estado
    user,
    isAuthenticated,
    isLoading,
    needsVerification,
    email,
    
    // Funciones
    handleSignUp,
    handleSignIn,
    handleSignOut,
    handleConfirmSignUp,
    checkAuthStatus,
    setNeedsVerification,
  };
}

