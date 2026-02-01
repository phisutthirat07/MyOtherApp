import { Stack } from "expo-router";
import { Colors } from "../constants/Colors";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.primary,
        },
        headerTintColor: Colors.white,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        contentStyle: {
          backgroundColor: Colors.background,
        },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="menu/index" options={{ title: "Our Menu" }} />
      <Stack.Screen name="menu/[id]" options={{ title: "Details" }} />
      <Stack.Screen name="cart" options={{ title: "Your Cart", presentation: 'modal' }} />
    </Stack>
  );
}
