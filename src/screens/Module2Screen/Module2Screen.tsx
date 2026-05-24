import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Switch,
  ScrollView,
} from 'react-native';
import { installSandbox } from 'react-native-jsi-sandbox';
import { styles } from './Module2Screen.styles';

export default function Module2Screen() {
  const [isSandboxInstalled, setIsSandboxInstalled] = useState<boolean>(false);

  // Math state
  const [numA, setNumA] = useState<string>('12');
  const [numB, setNumB] = useState<string>('30');
  const [mathResult, setMathResult] = useState<string>('Sandbox not installed');

  const [mul1, setMul1] = useState<string>('2');
  const [mul2, setMul2] = useState<string>('3');
  const [mulResult, setMulResult] = useState<string>('Sandbox not installed');

  const [div1, setDiv1] = useState<string>('5');
  const [div2, setDiv2] = useState<string>('7');
  const [divResult, setDivResult] = useState<string>('Sandbox not installed');

  // Greeting state
  const [username, setUsername] = useState<string>('Manish');
  const [isAdmin, setIsAdmin] = useState<boolean>(true);
  const [greetResult, setGreetResult] = useState<string>(
    'Sandbox not installed',
  );

  const handleInstallSandbox = () => {
    try {
      const success = installSandbox();
      setIsSandboxInstalled(success);

      if (success) {
        runMath(12, 30);
        runMultiply(2, 3);
        runDivision(5, 7);
        runGreeting('Manish', true);
      }
    } catch (error: any) {
      setMathResult(`❌ Error: ${error.message}`);
    }
  };

  const runMath = (a: number, b: number) => {
    try {
      if (!(global as any).addNumbers) return;
      const result = (global as any).addNumbers(a, b);
      setMathResult(`C++ Output: ${result}`);
    } catch (error: any) {
      setMathResult(`❌ JSI Exception: ${error.message}`);
    }
  };

  const runMultiply = (a: number, b: number) => {
    try {
      if (!(global as any).multiplyNumbers) return;
      const result = (global as any).multiplyNumbers(a, b);
      setMulResult(`C++ Output: ${result}`);
    } catch (error) {
      setMathResult(`❌ JSI Multiplication Exception: ${error.message}`);
    }
  };

  const runDivision = (a: number, b: number) => {
    try {
      if (!(global as any).divideNumbers) return;
      const result = (global as any).divideNumbers(a, b);
      setDivResult(`C++ Output: ${result}`);
    } catch (error) {
      setDivResult(`❌ JSI Division Exception: ${error.message}`);
    }
  };

  const runGreeting = (name: string, admin: boolean) => {
    try {
      if (!(global as any).greetUser) return;
      const result = (global as any).greetUser(name, admin);
      setGreetResult(result);
    } catch (error: any) {
      setGreetResult(`❌ JSI Exception: ${error.message}`);
    }
  };

  // Recalculate on input changes
  useEffect(() => {
    if (isSandboxInstalled) {
      const a = parseFloat(numA);
      const b = parseFloat(numB);
      runMath(isNaN(a) ? 0 : a, isNaN(b) ? 0 : b);
    }
  }, [numA, numB, isSandboxInstalled]);

  // Recalculate on input changes
  useEffect(() => {
    if (isSandboxInstalled) {
      const a1 = parseFloat(mul1);
      const b1 = parseFloat(mul2);
      runMultiply(isNaN(a1) ? 0 : a1, isNaN(b1) ? 0 : b1);
    }
  }, [isSandboxInstalled, mul1, mul2]);

  // Recalculate on input changes
  useEffect(() => {
    if (isSandboxInstalled) {
      const a1 = parseFloat(div1);
      const b1 = parseFloat(div2);
      runDivision(isNaN(a1) ? 0 : a1, isNaN(b1) ? 0 : b1);
    }
  }, [isSandboxInstalled, div1, div2]);

  useEffect(() => {
    if (isSandboxInstalled) {
      runGreeting(username, isAdmin);
    }
  }, [username, isAdmin, isSandboxInstalled]);

  return (
    <ScrollView
      style={styles.darkBg}
      contentContainerStyle={styles.screenContainer}
    >
      {/* Installation Warning */}
      {!isSandboxInstalled && (
        <View style={styles.installWarningCard}>
          <Text style={styles.installWarningText}>
            ⚠️ JSI bindings are not installed yet!
          </Text>
          <TouchableOpacity
            style={styles.miniInstallButton}
            onPress={handleInstallSandbox}
          >
            <Text style={styles.miniInstallButtonText}>Install Bindings</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Module 2 Card: Numbers */}
      <View style={[styles.card, !isSandboxInstalled && styles.cardDisabled]}>
        <Text style={styles.cardTitle}>Synchronous Add (double)</Text>
        <Text style={styles.cardDescription}>
          Performs double-precision addition synchronously inside the native C++
          thread.
        </Text>

        <View style={styles.row}>
          <View style={styles.inputCol}>
            <Text style={styles.label}>Number A</Text>
            <TextInput
              style={styles.input}
              value={numA}
              onChangeText={setNumA}
              keyboardType="numeric"
              editable={isSandboxInstalled}
              placeholderTextColor="#475569"
            />
          </View>
          <View style={styles.inputCol}>
            <Text style={styles.label}>Number B</Text>
            <TextInput
              style={styles.input}
              value={numB}
              onChangeText={setNumB}
              keyboardType="numeric"
              editable={isSandboxInstalled}
              placeholderTextColor="#475569"
            />
          </View>
        </View>

        <View style={styles.terminalContainer}>
          <Text style={styles.terminalText}>
            $ global.addNumbers({numA || '0'}, {numB || '0'})
          </Text>
          <Text style={styles.terminalOutput}>{mathResult}</Text>
        </View>
      </View>

      {/* Module 2 Card: Multiply Numbers */}
      <View style={[styles.card, !isSandboxInstalled && styles.cardDisabled]}>
        <Text style={styles.cardTitle}>Synchronous Multiply (double)</Text>
        <Text style={styles.cardDescription}>
          Performs double-precision multiplication synchronously inside the
          native C++ thread.
        </Text>

        <View style={styles.row}>
          <View style={styles.inputCol}>
            <Text style={styles.label}>Number A</Text>
            <TextInput
              style={styles.input}
              value={mul1}
              onChangeText={setMul1}
              keyboardType="numeric"
              editable={isSandboxInstalled}
              placeholderTextColor="#475569"
            />
          </View>
          <View style={styles.inputCol}>
            <Text style={styles.label}>Number B</Text>
            <TextInput
              style={styles.input}
              value={mul2}
              onChangeText={setMul2}
              keyboardType="numeric"
              editable={isSandboxInstalled}
              placeholderTextColor="#475569"
            />
          </View>
        </View>

        <View style={styles.terminalContainer}>
          <Text style={styles.terminalText}>
            $ global.addNumbers({mul1 || '0'}, {mul2 || '0'})
          </Text>
          <Text style={styles.terminalOutput}>{mulResult}</Text>
        </View>
      </View>

      {/* Module 2 Card: Division Numbers */}
      <View style={[styles.card, !isSandboxInstalled && styles.cardDisabled]}>
        <Text style={styles.cardTitle}>Synchronous Divide (double)</Text>
        <Text style={styles.cardDescription}>
          Performs double-precision division synchronously inside the native C++
          thread.
        </Text>

        <View style={styles.row}>
          <View style={styles.inputCol}>
            <Text style={styles.label}>Number A</Text>
            <TextInput
              style={styles.input}
              value={div1}
              onChangeText={setDiv1}
              keyboardType="numeric"
              editable={isSandboxInstalled}
              placeholderTextColor="#475569"
            />
          </View>
          <View style={styles.inputCol}>
            <Text style={styles.label}>Number B</Text>
            <TextInput
              style={styles.input}
              value={div2}
              onChangeText={setDiv2}
              keyboardType="numeric"
              editable={isSandboxInstalled}
              placeholderTextColor="#475569"
            />
          </View>
        </View>

        <View style={styles.terminalContainer}>
          <Text style={styles.terminalText}>
            $ global.divideNumbers({div1 || '0'}, {div2 || '0'})
          </Text>
          <Text style={styles.terminalOutput}>{divResult}</Text>
        </View>
      </View>

      {/* Module 2 Card: Strings & Booleans */}
      <View style={[styles.card, !isSandboxInstalled && styles.cardDisabled]}>
        <Text style={styles.cardTitle}>Dynamic Greetings</Text>
        <Text style={styles.cardDescription}>
          Translates JSI string to C++ `std::string` and boolean to native
          `bool`, manipulating strings synchronously.
        </Text>

        <View style={styles.row}>
          <View style={[styles.inputCol, { flex: 2 }]}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              editable={isSandboxInstalled}
              placeholderTextColor="#475569"
            />
          </View>
          <View style={[styles.inputCol, { flex: 1, alignItems: 'center' }]}>
            <Text style={styles.label}>Admin?</Text>
            <Switch
              value={isAdmin}
              onValueChange={setIsAdmin}
              disabled={!isSandboxInstalled}
              trackColor={{ false: '#334155', true: '#10B981' }}
              thumbColor={isAdmin ? '#F8FAFC' : '#94A3B8'}
            />
          </View>
        </View>

        <View style={styles.terminalContainer}>
          <Text style={styles.terminalText}>
            $ global.greetUser("{username}", {isAdmin ? 'true' : 'false'})
          </Text>
          <Text style={styles.terminalOutput}>{greetResult}</Text>
        </View>
      </View>
    </ScrollView>
  );
}
