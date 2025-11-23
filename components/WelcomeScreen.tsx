import type { AuthUser } from 'aws-amplify/auth';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { authStyles } from '../constants/styles';

interface WelcomeScreenProps {
  user: AuthUser | null;
  email: string;
  onSignOut: () => Promise<any>;
}

/**
 * Componente de pantalla de bienvenida después del login
 */
export function WelcomeScreen({ user, email, onSignOut }: WelcomeScreenProps) {
  const handleSignOut = async () => {
    try {
      await onSignOut();
      Alert.alert('Sesión cerrada', 'Has cerrado sesión correctamente');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Error al cerrar sesión');
    }
  };

  const displayEmail = user?.signInDetails?.loginId || email || 'Usuario';

  return (
    <View style={authStyles.container}>
      <Text style={authStyles.title}>¡Bienvenido!</Text>
      <Text style={authStyles.text}>Email: {displayEmail}</Text>
      <TouchableOpacity style={authStyles.button} onPress={handleSignOut}>
        <Text style={authStyles.buttonText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

