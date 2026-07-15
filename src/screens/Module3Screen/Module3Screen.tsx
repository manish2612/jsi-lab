import React, { useState } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { installSandbox } from 'react-native-jsi-sandbox';
import { styles } from './Module3Screen.styles';

export default function Module3Screen() {
  const [isSandboxInstalled, setIsSandboxInstalled] = useState<boolean>(false);

  // Object testing state
  const [objectText, setObjectText] = useState<string>('{\n  "id": 100,\n  "name": "Manish",\n  "verified": true\n}');
  const [objectResult, setObjectResult] = useState<string>('Run processObject to see C++ output');

  // Array testing state
  const [arrayText, setArrayText] = useState<string>('10, 20, 30, 40');
  const [arrayResult, setArrayResult] = useState<string>('Run processArray to see C++ output');

  const handleInstallSandbox = () => {
    try {
      const success = installSandbox();
      setIsSandboxInstalled(success);
    } catch (error: any) {
      setObjectResult(`❌ Error installing sandbox: ${error.message}`);
    }
  };

  const handleProcessObject = () => {
    try {
      // Parse the user's input text into a JS Object
      const jsObject = JSON.parse(objectText);

      // Verify JSI function is present
      // CHANGE "processObject" below to whatever C++ JSI function name you registered!
      const jsiFunction = (global as any).processObject;

      if (!jsiFunction) {
        setObjectResult('❌ JSI function "global.processObject" not found. Make sure you registered it in C++!');
        return;
      }

      // CALLING DIRECTLY IN C++!
      const resultObj = jsiFunction(jsObject);

      // Print the returned C++ object
      setObjectResult(JSON.stringify(resultObj, null, 2));
    } catch (error: any) {
      setObjectResult(`❌ Exception: ${error.message}`);
    }
  };

  const handleProcessArray = () => {
    try {
      // Convert comma-separated string to JS Array of numbers
      const jsArray = arrayText.split(',').map(item => {
        const num = parseFloat(item.trim());
        return isNaN(num) ? 0 : num;
      });

      // Verify JSI function is present
      // CHANGE "processArray" below to whatever C++ JSI function name you registered!
      const jsiFunction = (global as any).processArray;

      if (!jsiFunction) {
        setArrayResult('❌ JSI function "global.processArray" not found. Make sure you registered it in C++!');
        return;
      }

      // CALLING DIRECTLY IN C++!
      const resultArr = jsiFunction(jsArray);

      // Print the returned C++ array
      setArrayResult(JSON.stringify(resultArr));
    } catch (error: any) {
      setArrayResult(`❌ Exception: ${error.message}`);
    }
  };

  return (
    <ScrollView style={styles.darkBg} contentContainerStyle={styles.screenContainer}>
      {/* Installation Warning */}
      {!isSandboxInstalled && (
        <View style={styles.installWarningCard}>
          <Text style={styles.installWarningText}>⚠️ JSI bindings are not installed yet!</Text>
          <TouchableOpacity 
            style={styles.miniInstallButton}
            onPress={handleInstallSandbox}
          >
            <Text style={styles.miniInstallButtonText}>Install Bindings</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Card 1: Object Processing */}
      <View style={[styles.card, !isSandboxInstalled && styles.cardDisabled]}>
        <Text style={styles.cardTitle}>JS Object C++ Processing</Text>
        <Text style={styles.cardDescription}>
          Passes a full JavaScript Object to C++ where properties are read, modified, and a new object is returned.
        </Text>

        <Text style={{ color: '#94A3B8', fontSize: 12, marginBottom: 6, fontWeight: '700' }}>JS OBJECT (JSON FORMAT):</Text>
        <TextInput
          style={[styles.input, { height: 100, textAlignVertical: 'top', fontFamily: 'Courier', fontSize: 14 }]}
          value={objectText}
          onChangeText={setObjectText}
          multiline={true}
          editable={isSandboxInstalled}
          placeholderTextColor="#475569"
        />

        <TouchableOpacity 
          style={[styles.button, { marginTop: 12 }]} 
          onPress={handleProcessObject}
          disabled={!isSandboxInstalled}
        >
          <Text style={styles.buttonText}>Process Object in C++</Text>
        </TouchableOpacity>

        <View style={styles.terminalContainer}>
          <Text style={styles.terminalText}>$ global.processObject(input)</Text>
          <Text style={styles.terminalOutput}>{objectResult}</Text>
        </View>
      </View>

      {/* Card 2: Array Processing */}
      <View style={[styles.card, !isSandboxInstalled && styles.cardDisabled]}>
        <Text style={styles.cardTitle}>JS Array C++ Processing</Text>
        <Text style={styles.cardDescription}>
          Passes a JavaScript Array to C++ to iterate over elements, modify indices, and return a processed Array.
        </Text>

        <Text style={{ color: '#94A3B8', fontSize: 12, marginBottom: 6, fontWeight: '700' }}>JS ARRAY (COMMA SEPARATED):</Text>
        <TextInput
          style={[styles.input, { fontFamily: 'Courier' }]}
          value={arrayText}
          onChangeText={setArrayText}
          editable={isSandboxInstalled}
          placeholderTextColor="#475569"
        />

        <TouchableOpacity 
          style={[styles.button, { marginTop: 12 }]} 
          onPress={handleProcessArray}
          disabled={!isSandboxInstalled}
        >
          <Text style={styles.buttonText}>Process Array in C++</Text>
        </TouchableOpacity>

        <View style={styles.terminalContainer}>
          <Text style={styles.terminalText}>$ global.processArray(input)</Text>
          <Text style={styles.terminalOutput}>{arrayResult}</Text>
        </View>
      </View>
    </ScrollView>
  );
}
