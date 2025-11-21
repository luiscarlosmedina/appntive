import { YStack, Input, Button, Text } from 'tamagui'
import { useState } from 'react'
import { Link, router } from 'expo-router'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../utils/firebaseClient'
import { Alert } from 'react-native';
import useAuthStore from '../auth/useAuthStore';

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  // `auth` is imported from utils/firebaseClient which handles initialization
  const hanleSingIn = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log('Usuario autenticado:', user);
  Alert.alert('Éxito', 'Inicio de sesión exitoso');
        router.push("/map")

      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error('Error al iniciar sesión:', errorCode, errorMessage);
  Alert.alert('Error', `Error al iniciar sesión: ${errorMessage}`);

      });
  }

  return (
    <YStack f={1} jc="center" ai="center" bg="$background" p="$4">
      <YStack
        w="100%"
        maxWidth={420}
        p="$5"
        br="$4"
        bg="$color2"
        gap="$4"
        shadowColor="rgba(0,0,0,0.1)"
        shadowRadius={10}
      >
        <Text
          fontSize={28}
          fontWeight="bold"
          color="$color12"
          textAlign="center"
        >
          Iniciar sesión
        </Text>

        <Input
          placeholder="Correo electrónico"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          w="100%"
        />

        <Input
          placeholder="Contraseña"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          w="100%"
        />

        <Button backgroundColor={'black'} hoverStyle={{ backgroundColor: "black" }} pressStyle={{ backgroundColor: "black" }} color={'white'} size="$4" br="$4" w="100%" onPress={hanleSingIn}>
          Entrar
        </Button>
        <Link href="/register">

          <Button
            size="$4"
            br="$4"
            w="100%"
            variant="outlined"

          >
            Crear cuenta
          </Button>


        </Link>
        <Link href="/sensors">
          <Button size="$4" br="$4" w="100%" themeInverse>
            Probar sensores
          </Button>
        </Link>
      </YStack>
    </YStack>
  )
}
