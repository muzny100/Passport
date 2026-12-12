import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { RootNavigator } from './src/core/navigation/RootNavigator';
import { store } from './src/core/store';
import { useTheme } from './src/shared/theme';

function ThemedStatusBar() {
  return <StatusBar style={useTheme().dark ? 'light' : 'dark'} />;
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <RootNavigator />
        <ThemedStatusBar />
      </SafeAreaProvider>
    </Provider>
  );
}
