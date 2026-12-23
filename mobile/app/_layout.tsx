import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Resume details" }} />
      <Stack.Screen name="resume" options={{ title: "Resume" }} />
    </Stack>
  );
}
