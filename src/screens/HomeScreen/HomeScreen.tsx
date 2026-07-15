import React from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { styles } from './HomeScreen.styles';

export default function HomeScreen({ navigation }: any) {
  return (
    <ScrollView
      style={styles.darkBg}
      contentContainerStyle={styles.homeContainer}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>JSI Learning Portal</Text>
        <Text style={styles.headerSubtitle}>
          Master Low-Level React Native C++ JSI
        </Text>
      </View>

      {/* Card 1: Module 1 */}
      <TouchableOpacity
        style={styles.menuCard}
        onPress={() => navigation.navigate('Module1')}
        activeOpacity={0.8}
      >
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardBadge}>MODULE 1</Text>
          <Text style={styles.cardArrow}>→</Text>
        </View>
        <Text style={styles.menuCardTitle}>JSI Sandbox & Setup</Text>
        <Text style={styles.menuCardDescription}>
          Establish the sandbox, gain raw access to the JavaScript C++ engine,
          and inject your first global bindings.
        </Text>
        <View style={styles.tagRow}>
          <Text style={styles.tag}>jsi::Runtime</Text>
          <Text style={styles.tag}>HostFunctions</Text>
          <Text style={styles.tag}>std::move</Text>
        </View>
      </TouchableOpacity>

      {/* Card 2: Module 2 */}
      <TouchableOpacity
        style={styles.menuCard}
        onPress={() => navigation.navigate('Module2')}
        activeOpacity={0.8}
      >
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardBadge}>MODULE 2</Text>
          <Text style={styles.cardArrow}>→</Text>
        </View>
        <Text style={styles.menuCardTitle}>Primitives & Type Safety</Text>
        <Text style={styles.menuCardDescription}>
          Master conversions of dynamic JavaScript values (Numbers, Strings,
          Booleans) into strict C++ primitive variables.
        </Text>
        <View style={styles.tagRow}>
          <Text style={styles.tag}>jsi::Value</Text>
          <Text style={styles.tag}>Type Safety</Text>
          <Text style={styles.tag}>jsi::JSError</Text>
        </View>
      </TouchableOpacity>

      {/* Card 3: Module 3 */}
      <TouchableOpacity
        style={styles.menuCard}
        onPress={() => navigation.navigate('Module3')}
        activeOpacity={0.8}
      >
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardBadge}>MODULE 3</Text>
          <Text style={styles.cardArrow}>→</Text>
        </View>
        <Text style={styles.menuCardTitle}>
          Complex Data (Objects & Arrays)
        </Text>
        <Text style={styles.menuCardDescription}>
          Learn how to dynamically construct, read, and modify key-value
          JavaScript Objects and Arrays in C++.
        </Text>
        <View style={styles.tagRow}>
          <Text style={styles.tag}>jsi::Object</Text>
          <Text style={styles.tag}>jsi::Array</Text>
          <Text style={styles.tag}>Property Iteration</Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}
