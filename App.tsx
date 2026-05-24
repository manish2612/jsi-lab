/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { installSandbox } from 'react-native-jsi-sandbox';
import { useState } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const styles = getStyles(safeAreaInsets);
  const [isSandboxInstalled, setIsSandboxInstalled] = useState<boolean>(false);
  const [helloResult, setHelloResult] = useState<string>(
    'Click "Install JSI Sandbox" to begin',
  );

  const handleInstallation = () => {
    try {
      // 1. Call our TurboModule's install function
      const success = installSandbox();
      setIsSandboxInstalled(success);
      if (success) {
        // 2. Access the JSI C++ function directly from the global object!
        // We cast global to `any` because TS doesn't know about custom global properties yet.
        const message = (global as any).helloJSI();
        setHelloResult(message);
      } else {
        setHelloResult('❌ Native module returned false');
      }
    } catch (error: any) {
      setHelloResult(`❌ Error installing JSI: ${error.message}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.link} onPress={handleInstallation}>
        {isSandboxInstalled
          ? '✓ JSI Sandbox Installed'
          : 'Click here Install JSI Sandbox'}
      </Text>
      <Text>{helloResult}</Text>
    </View>
  );
}

const getStyles = safeAreaInsets =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: safeAreaInsets?.top || 32,
      paddingBottom: safeAreaInsets?.bottom || 32,
      paddingHorizontal: 16,
    },
    link: {
      marginVertical: 8,
      fontSize: 18,
      textDecorationLine: 'underline',
    },
  });

export default App;
