import { Comfortaa_700Bold } from '@expo-google-fonts/comfortaa/700Bold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AuthProvider, useAuth } from '@/auth/auth-context';
import { OnboardingProvider, useOnboarding } from '@/onboarding/onboarding-context';
import { ThemeProvider, useTheme } from '@/theme/theme-context';

SplashScreen.preventAutoHideAsync();

/**
 * Route guards: which screens exist depends on the session.
 * Signed out -> login; signed in but not onboarded -> onboarding; otherwise the app.
 * When the state changes, Expo Router moves the user to an available screen by itself.
 */
function ThemedStack() {
  const { colors } = useTheme();
  const { status } = useAuth();
  const { onboarded } = useOnboarding();

  const signedIn = status === 'signedIn';
  // Keep the splash screen until we know where to send the user, so no wrong screen flashes.
  const ready = status === 'signedOut' || (signedIn && onboarded !== null);

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        contentStyle: { backgroundColor: colors.bg },
      }}>
      <Stack.Protected guard={signedIn && onboarded === true}>
        <Stack.Screen name="index" />
        <Stack.Screen name="menu" />
      </Stack.Protected>
      <Stack.Protected guard={signedIn && onboarded === false}>
        <Stack.Screen name="onboarding" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Nunito_700Bold,
    Nunito_800ExtraBold,
    Comfortaa_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <AuthProvider>
          <OnboardingProvider>
            <ThemedStack />
          </OnboardingProvider>
        </AuthProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
