import { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { authStyles } from '../constants/styles';
import type { VerificationData } from '../types/auth.types';

interface VerificationFormProps {
  email: string;
  onVerify: (data: VerificationData) => Promise<any>;
  onBack: () => void;
}

/**
 * Componente de formulario de verificación de email
 */
export function VerificationForm({ email, onVerify, onBack }: VerificationFormProps) {
  const [verificationCode, setVerificationCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleVerify = async () => {
    if (!verificationCode) {
      Alert.alert('Error', 'Por favor ingresa el código de verificación');
      return;
    }

    try {
      setIsLoading(true);
      await onVerify({ email, code: verificationCode });
      setVerificationCode('');
      // No mostrar alert aquí, se maneja en el componente padre
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Código de verificación inválido');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={authStyles.container}>
      <Text style={authStyles.title}>Verificar Cuenta</Text>
      <TextInput
        style={authStyles.input}
        placeholder="Código de verificación"
        value={verificationCode}
        onChangeText={setVerificationCode}
        keyboardType="number-pad"
        editable={!isLoading}
      />
      <TouchableOpacity
        style={authStyles.button}
        onPress={handleVerify}
        disabled={isLoading}
      >
        <Text style={authStyles.buttonText}>
          {isLoading ? 'Verificando...' : 'Verificar'}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onBack} disabled={isLoading}>
        <Text style={authStyles.linkText}>Volver al inicio de sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

