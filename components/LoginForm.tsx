import { useEffect, useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { authStyles } from '../constants/styles';
import type { AuthCredentials } from '../types/auth.types';

interface LoginFormProps {
  initialEmail?: string;
  onSignIn: (credentials: AuthCredentials) => Promise<any>;
  onSignUp: (credentials: AuthCredentials) => Promise<any>;
}

/**
 * Componente de formulario de login y registro
 */
export function LoginForm({ initialEmail = '', onSignIn, onSignUp }: LoginFormProps) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Actualizar email cuando cambia initialEmail (útil después de verificación)
  useEffect(() => {
    if (initialEmail) {
      setEmail(initialEmail);
    }
  }, [initialEmail]);

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    try {
      setIsLoading(true);
      await onSignIn({ email, password });
      // Si llegamos aquí, el login fue exitoso
    } catch (error: any) {
      const errorMessage = error?.message || error?.toString() || 'Error desconocido';
      Alert.alert('Error al iniciar sesión', errorMessage);
      console.error('Error en login:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    try {
      setIsLoading(true);
      await onSignUp({ email, password });
      Alert.alert('Verificación requerida', 'Por favor revisa tu correo para el código de verificación');
    } catch (error: any) {
      Alert.alert('Error al registrarse', error.message || 'Ocurrió un error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={authStyles.container}>
      <Text style={authStyles.title}>Autenticación con Cognito</Text>

      <TextInput
        style={authStyles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        editable={!isLoading}
      />

      <TextInput
        style={authStyles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        editable={!isLoading}
      />

      <TouchableOpacity
        style={authStyles.button}
        onPress={handleSignIn}
        disabled={isLoading}
      >
        <Text style={authStyles.buttonText}>
          {isLoading ? 'Cargando...' : 'Iniciar Sesión'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[authStyles.button, authStyles.buttonSecondary]}
        onPress={handleSignUp}
        disabled={isLoading}
      >
        <Text style={authStyles.buttonText}>
          {isLoading ? 'Cargando...' : 'Registrarse'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

