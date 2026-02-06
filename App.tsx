/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import {
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useCallback, useEffect } from 'react';
import { activate, reportEvent } from 'react-native-metrica';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    activate('c8bcab66-813a-442a-b534-92c4847c2844');
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  const onPress = useCallback(() => {
    reportEvent('Click on button', {
      fromPlatform: Platform.OS,
      isNative: true,
    });
  }, []);

  return (
    <View style={styles.container}>
      <View>
        <TouchableOpacity
          onPress={onPress}
          style={{
            marginTop: 50,
          }}
        >
          <Text>Send Event</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
