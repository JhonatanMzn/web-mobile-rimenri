import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, Alert } from 'react-native';
import { LoginForm } from '../components/LoginForm';
import { VerificationForm } from '../components/VerificationForm';
import { WelcomeScreen } from '../components/WelcomeScreen';
import { Colors } from '../constants/colors';
import { useAuth } from '../hooks/useAuth';

/**
 * Pantalla principal de autenticación
 * Maneja la navegación entre los diferentes estados: login, verificación, y bienvenida
 */
export default function AuthScreen() {
  const {
    user,
    isAuthenticated,
    isLoading,
    needsVerification,
    email,
    handleSignUp,
    handleSignIn,
    handleSignOut,
    handleConfirmSignUp,
    setNeedsVerification,
  } = useAuth();

  // Mostrar indicador de carga mientras verifica el estado de autenticación
  if (isLoading) {
    return (
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <ActivityIndicator size="large" color={Colors.link} />
      </LinearGradient>
    );
  }

  // Pantalla de bienvenida si el usuario está autenticado
  if (isAuthenticated) {
    return <WelcomeScreen user={user} email={email} onSignOut={handleSignOut} />;
  }

  // Pantalla de verificación si se necesita verificar el email
  if (needsVerification) {
    return (
      <VerificationForm
        email={email}
        onVerify={async (data) => {
          try {
            await handleConfirmSignUp(data);
            Alert.alert('Éxito', 'Cuenta verificada. Ahora puedes iniciar sesión');
          } catch (error: any) {
            // Error manejado en VerificationForm
          }
        }}
        onBack={() => setNeedsVerification(false)}
      />
    );
  }

  // Pantalla de login/registro por defecto
  return (
    <LoginForm
      initialEmail={email}
      onSignIn={async (credentials) => {
        await handleSignIn(credentials);
      }}
      onSignUp={async (credentials) => {
        await handleSignUp(credentials);
      }}
    />
  );
}
