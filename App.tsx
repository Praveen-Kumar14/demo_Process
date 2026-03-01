import 'react-native-gesture-handler';
import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Drawer = createDrawerNavigator();

/* -------------------- Home Screen -------------------- */
function HomeScreen() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDarkMode ? '#121212' : '#ffffff' }
    ]}>
      <Text style={[
        styles.text,
        { color: isDarkMode ? '#ffffff' : '#000000' }
      ]}>
        Welcome to Home Page 🚀
      </Text>
    </View>
  );
}

/* -------------------- App -------------------- */
function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Drawer.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: '#6200EE' },
            headerTintColor: '#fff',
            drawerActiveTintColor: '#6200EE',
          }}
        >
          <Drawer.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Home Page' }}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
  },
});

export default App;