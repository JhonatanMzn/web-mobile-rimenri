import { confirmSignUp, getCurrentUser, signIn, signOut, signUp } from 'aws-amplify/auth';
import type { AuthCredentials, VerificationData } from '../types/auth.types';

/**
 * Servicio de autenticación
 * Maneja todas las operaciones de autenticación con AWS Cognito
 */
export class AuthService {
  /**
   * Verifica si hay un usuario autenticado actualmente
   */
  static async checkAuthStatus() {
    try {
      const currentUser = await getCurrentUser();
      return { user: currentUser, isAuthenticated: true };
    } catch (error) {
      return { user: null, isAuthenticated: false };
    }
  }

  /**
   * Registra un nuevo usuario
   * @param credentials - Email y contraseña del usuario
   * @returns Objeto con información del registro y siguiente paso
   */
  static async signUp(credentials: AuthCredentials) {
    const { email, password } = credentials;

    try {
      const result = await signUp({
        username: email,
        password,
        options: {
          userAttributes: {
            email,
          },
        },
      });

      return result;
    } catch (error: any) {
      // Manejar errores específicos de registro
      if (error.name === 'UsernameExistsException') {
        throw new Error('El usuario ya existe. Por favor inicia sesión o verifica tu cuenta');
      }
      
      if (error.name === 'InvalidPasswordException') {
        throw new Error('La contraseña no cumple con los requisitos');
      }
      
      if (error.name === 'InvalidParameterException') {
        throw new Error('Email inválido');
      }
      
      const errorMessage = error.message || error.toString() || 'Error al registrar usuario';
      throw new Error(errorMessage);
    }
  }

  /**
   * Verifica la cuenta del usuario con el código recibido por email
   * @param verificationData - Email y código de verificación
   */
  static async confirmSignUp(verificationData: VerificationData) {
    const { email, code } = verificationData;

    await confirmSignUp({
      username: email,
      confirmationCode: code,
    });
  }

  /**
   * Inicia sesión con email y contraseña
   * @param credentials - Email y contraseña del usuario
   * @returns Usuario autenticado
   */
  static async signIn(credentials: AuthCredentials) {
    const { email, password } = credentials;

    try {
      const result = await signIn({
        username: email,
        password,
      });

      // Verificar si la sesión está completa
      if (result.isSignedIn) {
        const currentUser = await getCurrentUser();
        return currentUser;
      }

      // Si hay un siguiente paso (como MFA, cambio de contraseña, etc.)
      if (result.nextStep) {
        const nextStepType = result.nextStep.signInStep;
        
        if (nextStepType === 'CONFIRM_SIGN_IN_WITH_SMS_CODE' ||
            nextStepType === 'CONFIRM_SIGN_IN_WITH_TOTP_CODE') {
          throw new Error('Se requiere autenticación de dos factores');
        }
        
        if (nextStepType === 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED') {
          throw new Error('Se requiere establecer una nueva contraseña');
        }
      }

      throw new Error('No se pudo completar el inicio de sesión');
    } catch (error: any) {
      const underlyingError = error?.underlyingError;
      const errorName = error?.name || underlyingError?.name || underlyingError?.code;
      const errorCode = error?.code || underlyingError?.code;

      // Capturar y formatear errores específicos de Amplify
      if (errorName === 'NotAuthorizedException' || errorName === 'NotAuthorized' || errorCode === 'NotAuthorizedException') {
        throw new Error('Email o contraseña incorrectos. Verifica tus credenciales.');
      }
      
      if (errorName === 'UserNotConfirmedException' || errorName === 'UserNotConfirmed' || errorCode === 'UserNotConfirmedException') {
        throw new Error('Por favor verifica tu cuenta antes de iniciar sesión. Revisa tu correo para el código de verificación.');
      }
      
      if (errorName === 'UserNotFoundException' || errorName === 'UserNotFound' || errorCode === 'UserNotFoundException') {
        throw new Error('Usuario no encontrado. Verifica tu email.');
      }
      
      if (errorName === 'TooManyRequestsException' || errorName === 'TooManyRequests' || errorCode === 'TooManyRequestsException') {
        throw new Error('Demasiados intentos. Por favor intenta más tarde.');
      }

      if (errorName === 'InvalidPasswordException' || errorName === 'InvalidPassword' || errorCode === 'InvalidPasswordException') {
        throw new Error('La contraseña es incorrecta.');
      }

      // Extraer mensaje de error
      const errorMessage = underlyingError?.message || error?.message || 'Error al iniciar sesión';
      throw new Error(errorMessage);
    }
  }

  /**
   * Cierra la sesión del usuario actual
   */
  static async signOut() {
    await signOut();
  }

  /**
   * Obtiene el usuario actualmente autenticado
   */
  static async getCurrentUser() {
    return await getCurrentUser();
  }
}

