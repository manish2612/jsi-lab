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
  return (
    <View style={styles.container}>
      <Text>JSI</Text>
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
  });

export default App;
