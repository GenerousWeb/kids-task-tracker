
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { KidsProvider } from '../context/KidsContext';

export default function RootLayout() {
  return (
    <KidsProvider>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen 
          name="index" 
          options={{ 
            title: "My Kids",
            headerStyle: { backgroundColor: '#5C6BC0' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' }
          }} 
        />
        <Stack.Screen 
          name="add-kid" 
          options={{ 
            title: "Add New Kid",
            presentation: 'modal',
            headerStyle: { backgroundColor: '#5C6BC0' },
            headerTintColor: '#fff'
          }} 
        />
        <Stack.Screen 
          name="kid/[id]" 
          options={{ 
            title: "Kid Details",
            headerStyle: { backgroundColor: '#5C6BC0' },
            headerTintColor: '#fff'
          }} 
        />
        <Stack.Screen 
          name="rewards" 
          options={{ 
            title: "Rewards",
            headerStyle: { backgroundColor: '#5C6BC0' },
            headerTintColor: '#fff'
          }} 
        />
      </Stack>
    </KidsProvider>
  );
}