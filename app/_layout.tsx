import { KidsProvider } from "@/context/KidsContext";
import { Stack } from "expo-router";
import { PaperProvider } from "react-native-paper";

export default function RootLayout() {
  return (<PaperProvider>
      <KidsProvider>
        <Stack>
          <Stack.Screen name="HomeScreen" options={{ title: "Home" }} />
          <Stack.Screen name="AddKidScreen" options={{ title: "Add Kid" }} />
          <Stack.Screen name="KidDetailScreen" options={{ title: "Kid" }} />
        </Stack>
      </KidsProvider>
    </PaperProvider>)
}
