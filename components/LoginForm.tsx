import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/colors';
import type { AuthCredentials } from '../types/auth.types';

interface LoginFormProps {
  initialEmail?: string;
  onSignIn: (credentials: AuthCredentials) => Promise<any>;
  onSignUp: (credentials: AuthCredentials) => Promise<any>;
}

/**
 * Componente de formulario de login profesional
 * Diseño moderno con gradiente azul oscuro y tarjeta flotante
 */
export function LoginForm({ initialEmail = '', onSignIn, onSignUp }: LoginFormProps) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
    } catch (error: any) {
      Alert.alert('Error al iniciar sesión', error?.message || 'Credenciales inválidas');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    handleSignUpAction();
  };

  const handleSignUpAction = async () => {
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

  const handleGoogleSignIn = () => {
    // TODO: Implementar login con Google
    Alert.alert('Próximamente', 'El login con Google estará disponible pronto');
  };

  const handleForgotPassword = () => {
    // TODO: Implementar recuperación de contraseña
    Alert.alert('Próximamente', 'La recuperación de contraseña estará disponible pronto');
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        style={{ flex: 1 }}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Tarjeta principal */}
          <View style={styles.card}>
            {/* Icono de cerebro/logotipo */}
            <View style={styles.logoContainer}>
              <View style={styles.logoCircle}>
                <Image
                  source={require('../assets/images/icono.png')}
                  style={styles.logoImage}
                  resizeMode="cover"
                />
              </View>
            </View>

            {/* Título principal */}
            <Text style={styles.title}>Minds at Rest</Text>

            {/* Subtítulo 1 */}
            <Text style={styles.subtitle1}>Trastornos del Espectro Obsesivo-Compulsivo y Relacionados</Text>

            {/* Subtítulo 2 */}
            <Text style={styles.subtitle2}>Soporte TEOC. Para Profesionales</Text>

            {/* Campo de email */}
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color={Colors.inputIcon} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Correo Electrónico"
                placeholderTextColor={Colors.inputPlaceholder}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
            </View>

            {/* Campo de contraseña */}
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color={Colors.inputIcon} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor={Colors.inputPlaceholder}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
                disabled={isLoading}
              >
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={Colors.inputIcon}
                />
              </TouchableOpacity>
            </View>

            {/* Enlace "Olvidé mi contraseña" */}
            <TouchableOpacity
              onPress={handleForgotPassword}
              style={styles.forgotPasswordLink}
              disabled={isLoading}
            >
              <Text style={styles.forgotPasswordText}>¿Olvidé mi contraseña?</Text>
            </TouchableOpacity>

            {/* Botón Iniciar Sesión */}
            <TouchableOpacity
              style={[styles.buttonPrimary, isLoading && styles.buttonDisabled]}
              onPress={handleSignIn}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonPrimaryText}>
                {isLoading ? 'Cargando...' : 'Iniciar Sesión'}
              </Text>
            </TouchableOpacity>

            {/* Divisor "o" */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>o</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Botón Continuar con Google */}
            <TouchableOpacity
              style={[styles.buttonGoogle, isLoading && styles.buttonDisabled]}
              onPress={handleGoogleSignIn}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <View style={styles.googleIconContainer}>
                <Image
                  source={require('../assets/images/google.webp')}
                  style={styles.googleLogoImage}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.buttonGoogleText}>Continuar con Google</Text>
            </TouchableOpacity>

            {/* Texto de registro */}
            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>¿No tienes una cuenta? </Text>
              <TouchableOpacity onPress={handleSignUp} disabled={isLoading}>
                <Text style={styles.registerLink}>Regístrate aquí</Text>
              </TouchableOpacity>
            </View>

            {/* Enlaces de políticas */}
            <View style={styles.policiesContainer}>
              <TouchableOpacity disabled={isLoading}>
                <Text style={styles.policyLink}>Política de Privacidad</Text>
              </TouchableOpacity>
              <TouchableOpacity disabled={isLoading}>
                <Text style={styles.policyLink}>Términos de Servicio</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 20,
    padding: 30,
    marginHorizontal: 10,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1e3a5f',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.textTertiary,
    overflow: 'hidden',
  },
  logoImage: {
    width: 90,
    height: 90,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  subtitle1: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 20,
  },
  subtitle2: {
    fontSize: 12,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    height: 52,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1a1a1a',
    paddingVertical: 0,
  },
  eyeIcon: {
    padding: 5,
  },
  forgotPasswordLink: {
    alignSelf: 'flex-start',
    marginBottom: 25,
    marginTop: -5,
  },
  forgotPasswordText: {
    color: Colors.link,
    fontSize: 14,
  },
  buttonPrimary: {
    backgroundColor: Colors.buttonPrimary,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonPrimaryText: {
    color: Colors.buttonPrimaryText,
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.divider,
  },
  dividerText: {
    color: Colors.divider,
    marginHorizontal: 15,
    fontSize: 14,
  },
  buttonGoogle: {
    backgroundColor: Colors.buttonGoogle,
    borderRadius: 12,
    height: 52,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
  },
  googleIconContainer: {
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleLogoImage: {
    width: 24,
    height: 24,
  },
  buttonGoogleText: {
    color: Colors.buttonGoogleText,
    fontSize: 16,
    fontWeight: '600',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  registerText: {
    color: Colors.textTertiary,
    fontSize: 14,
  },
  registerLink: {
    color: Colors.linkSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  policiesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  policyLink: {
    color: Colors.textTertiary,
    fontSize: 12,
  },
});
