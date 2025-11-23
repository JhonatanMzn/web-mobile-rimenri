# MiApp - Autenticación con AWS Amplify y Cognito

Aplicación móvil desarrollada con Expo y React Native que implementa autenticación de usuarios utilizando AWS Amplify Gen 2 y Amazon Cognito.

## 🚀 Requisitos Previos

- [Node.js](https://nodejs.org/) (versión 18 o superior)
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)
- Cuenta de Expo (gratuita en [expo.dev](https://expo.dev))
- Cuenta de AWS configurada para usar Amplify Sandbox

## ⚠️ IMPORTANTE: Expo Go NO es Compatible

**AWS Amplify requiere módulos nativos** que Expo Go no soporta. **DEBES usar un Development Build** para que la autenticación funcione correctamente.

La solución recomendada es usar **EAS Build** para crear un Development Build en la nube.

## 📦 Instalación

1. **Clonar o descargar el proyecto**

2. **Instalar las dependencias**

   ```bash
   npm install
   ```

3. **Configurar AWS Amplify Sandbox**

   Asegúrate de tener AWS Amplify Sandbox configurado. Si no lo tienes, ejecuta:

   ```bash
   npx ampx sandbox
   ```

   Esto creará los recursos de AWS necesarios (Cognito User Pool, Identity Pool, etc.) y generará el archivo `amplify_outputs.json`.

## ▶️ Ejecutar la Aplicación con EAS Build (Recomendado)

### Paso 1: Instalar EAS CLI

```bash
npm install -g eas-cli
```

### Paso 2: Iniciar sesión en Expo

```bash
eas login
```

Si no tienes una cuenta, puedes crearla desde [expo.dev/signup](https://expo.dev/signup).

### Paso 3: Configurar EAS Build

```bash
eas build:configure
```

Esto creará o actualizará el archivo `eas.json` con la configuración necesaria.

### Paso 4: Crear un Development Build para Android

```bash
eas build --profile development --platform android
```

**Nota**: Este proceso puede tardar 10-20 minutos la primera vez, ya que EAS está construyendo tu aplicación en la nube.

### Paso 5: Descargar e instalar el APK

Una vez completado el build:

1. **EAS te proporcionará un enlace** para descargar el APK
2. **Descarga el APK** en tu dispositivo Android
3. **Instala el APK** (puede que necesites habilitar "Instalar desde fuentes desconocidas" en tu dispositivo)
4. **Abre la aplicación** instalada

### Paso 6: Iniciar el servidor de desarrollo

Con la app instalada en tu dispositivo, inicia el servidor de desarrollo:

```bash
npx expo start --dev-client
```

Luego:
- **Escanea el código QR** con la aplicación Development Build instalada (no con Expo Go)
- O presiona `a` para abrir directamente en Android

La aplicación Development Build funcionará exactamente como Expo Go, pero **con soporte para módulos nativos** de AWS Amplify.

### Opciones adicionales

#### Para iOS (solo en macOS):

```bash
eas build --profile development --platform ios
```

#### Para crear builds locales (requiere Android Studio/Xcode configurado):

```bash
# Android
npx expo prebuild
npx expo run:android

# iOS (solo macOS)
npx expo run:ios
```

## 🔐 Funcionalidades

- ✅ Registro de nuevos usuarios con email
- ✅ Verificación de email con código
- ✅ Inicio de sesión
- ✅ Cierre de sesión
- ✅ Verificación automática de sesión activa

## 📁 Estructura del Proyecto

```
miapp/
├── app/
│   ├── _layout.tsx           # Configuración raíz y inicialización de Amplify
│   └── index.tsx             # Pantalla principal de autenticación
├── components/               # Componentes reutilizables
│   ├── LoginForm.tsx         # Formulario de login/registro
│   ├── VerificationForm.tsx  # Formulario de verificación de email
│   └── WelcomeScreen.tsx     # Pantalla de bienvenida
├── hooks/                    # Custom hooks
│   └── useAuth.ts            # Hook para manejo de autenticación
├── services/                 # Servicios
│   └── authService.ts        # Servicio de autenticación con Amplify
├── types/                    # Tipos TypeScript
│   └── auth.types.ts         # Tipos para autenticación
├── constants/                # Constantes
│   ├── colors.ts             # Paleta de colores
│   └── styles.ts             # Estilos compartidos
├── amplify/
│   └── backend.ts            # Configuración del backend AWS (Cognito)
├── amplify_outputs.json      # Configuración generada por Amplify Sandbox
├── eas.json                  # Configuración de EAS Build
├── package.json
└── README.md
```

## 🛠️ Comandos Útiles

### Desarrollo

```bash
# Iniciar servidor de desarrollo con dev client (para Development Build)
npx expo start --dev-client

# Iniciar servidor de desarrollo con túnel
npx expo start --tunnel

# Iniciar servidor de desarrollo normal
npx expo start

# Iniciar en Web (funcionalidad limitada)
npm run web
```

### EAS Build

```bash
# Crear development build para Android
eas build --profile development --platform android

# Crear development build para iOS
eas build --profile development --platform ios

# Ver builds en progreso
eas build:list
```

### Otros

```bash
# Ejecutar linter
npm run lint

# Iniciar/actualizar Amplify Sandbox
npx ampx sandbox
```

## 📝 Notas Importantes

### ⚠️ Limitaciones con Expo Go

**AWS Amplify NO funciona con Expo Go** debido a los módulos nativos requeridos para operaciones criptográficas (SRP). Debes usar un **Development Build** creado con EAS Build o localmente.

### Requisitos de contraseña

Las contraseñas deben cumplir con:
- Mínimo 8 caracteres
- Al menos una letra mayúscula
- Al menos una letra minúscula
- Al menos un número
- Al menos un símbolo

### Verificación de email

Después de registrarte, recibirás un código de verificación en tu email. Ingresa este código para activar tu cuenta.

### Amplify Sandbox

El Sandbox se ejecuta en modo de desarrollo. Para producción, necesitarás configurar un backend de Amplify permanente.

### EAS Build

- Los builds de desarrollo son **gratuitos** para proyectos públicos
- El primer build puede tardar 10-20 minutos
- Los builds subsecuentes suelen ser más rápidos gracias al caché
- Puedes ver el progreso en [expo.dev](https://expo.dev) en tu cuenta

## 🔧 Tecnologías Utilizadas

- [Expo](https://expo.dev/) - Framework para desarrollo móvil
- [React Native](https://reactnative.dev/) - Framework de UI
- [AWS Amplify Gen 2](https://docs.amplify.aws/) - Backend as a Service
- [Amazon Cognito](https://aws.amazon.com/cognito/) - Servicio de autenticación
- [TypeScript](https://www.typescriptlang.org/) - Lenguaje de programación

## 📚 Documentación

- [Expo Documentation](https://docs.expo.dev/)
- [AWS Amplify Documentation](https://docs.amplify.aws/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
