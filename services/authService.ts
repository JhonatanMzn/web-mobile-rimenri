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
      console.log('Intentando iniciar sesión con email:', email);
      
      const result = await signIn({
        username: email,
        password,
      });

      console.log('Resultado de signIn:', JSON.stringify(result, null, 2));

      // Verificar si la sesión está completa
      if (result.isSignedIn) {
        console.log('Sesión iniciada, obteniendo usuario actual...');
        const currentUser = await getCurrentUser();
        console.log('Usuario actual obtenido exitosamente');
        return currentUser;
      }

      // Si hay un siguiente paso (como MFA, cambio de contraseña, etc.)
      if (result.nextStep) {
        const nextStepType = result.nextStep.signInStep;
        console.log('Siguiente paso requerido:', nextStepType);
        
        if (nextStepType === 'CONFIRM_SIGN_IN_WITH_SMS_CODE' ||
            nextStepType === 'CONFIRM_SIGN_IN_WITH_TOTP_CODE') {
          throw new Error('Se requiere autenticación de dos factores');
        }
        
        if (nextStepType === 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED') {
          throw new Error('Se requiere establecer una nueva contraseña');
        }
      }

      console.warn('signIn result no tiene isSignedIn ni nextStep claro:', result);
      throw new Error('No se pudo completar el inicio de sesión');
    } catch (error: any) {
      // Log detallado del error para depuración
      console.error('Error completo en signIn:');
      console.error('- name:', error?.name);
      console.error('- message:', error?.message);
      console.error('- code:', error?.code);
      console.error('- underlyingError:', error?.underlyingError);
      console.error('- recoverySuggestion:', error?.recoverySuggestion);
      console.error('- errorType:', error?.errorType);
      console.error('- cause:', error?.cause);
      console.error('- toString:', error?.toString ? error.toString() : 'N/A');
      console.error('- stack:', error?.stack);
      console.error('- Error completo:', error);
      
      // Intentar acceder a propiedades específicas de AuthError de Amplify
      if (error?.underlyingError) {
        console.error('Underlying error:', error.underlyingError);
        if (error.underlyingError.name) {
          console.error('Underlying error name:', error.underlyingError.name);
        }
        if (error.underlyingError.message) {
          console.error('Underlying error message:', error.underlyingError.message);
        }
      }

      // Verificar el underlyingError primero (Amplify v6 a menudo envuelve errores aquí)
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

      if (errorName === 'AliasExistsException' || errorName === 'AliasExists' || errorCode === 'AliasExistsException') {
        throw new Error('Ya existe un usuario con este email.');
      }

      if (errorName === 'InvalidPasswordException' || errorName === 'InvalidPassword' || errorCode === 'InvalidPasswordException') {
        throw new Error('La contraseña es incorrecta.');
      }

      // Intentar extraer el mensaje del error de diferentes formas
      let errorMessage = 'Error desconocido al iniciar sesión';
      
      // Intentar obtener el mensaje del underlyingError primero (más probable que tenga info útil)
      if (underlyingError?.message) {
        errorMessage = underlyingError.message;
      } else if (underlyingError?.toString && typeof underlyingError.toString === 'function') {
        errorMessage = underlyingError.toString();
      } else if (error?.message) {
        errorMessage = error.message;
      } else if (error?.toString && typeof error.toString === 'function') {
        errorMessage = error.toString();
      } else if (typeof error === 'string') {
        errorMessage = error;
      } else if (error?.cause?.message) {
        errorMessage = error.cause.message;
      } else if (error?.recoverySuggestion) {
        errorMessage = error.recoverySuggestion;
      }

      // Si el mensaje es "An unknown error has occurred", intentar obtener más info
      if (errorMessage.includes('unknown error') || errorMessage.includes('An unknown error')) {
        // Verificar si hay un código de error o más información
        const errorInfo = errorName || errorCode || underlyingError?.code || 'desconocido';
        errorMessage = `Error al iniciar sesión (${errorInfo}). Verifica que: 1) Tu cuenta esté verificada 2) Las credenciales sean correctas 3) Tu contraseña tenga al menos 8 caracteres con mayúsculas, minúsculas, números y símbolos.`;
      }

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

