import React, { useState } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { installSandbox } from 'react-native-jsi-sandbox';
import { styles } from './Module1Screen.styles';

export default function Module1Screen() {
  const [isSandboxInstalled, setIsSandboxInstalled] = useState<boolean>(false);
  const [helloResult, setHelloResult] = useState<string>('Click "Install JSI Sandbox" to begin');

  const handleInstallSandbox = () => {
    try {
      const success = installSandbox();
      setIsSandboxInstalled(success);

      if (success) {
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
    <View style={[styles.darkBg, styles.screenContainer]}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sandbox Setup</Text>
        <Text style={styles.cardDescription}>
          Initialize the native TurboModule. It triggers `installJSIBindingsWithRuntime`, executing C++ bindings on the active Hermes environment.
        </Text>

        <TouchableOpacity 
          style={[styles.button, isSandboxInstalled && styles.buttonSuccess]} 
          onPress={handleInstallSandbox}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {isSandboxInstalled ? '✓ JSI Sandbox Installed' : 'Install JSI Sandbox'}
          </Text>
        </TouchableOpacity>
        
        <View style={styles.terminalContainer}>
          <Text style={styles.terminalText}>$ global.helloJSI()</Text>
          <Text style={styles.terminalOutput}>{helloResult}</Text>
        </View>
      </View>
    </View>
  );
}
