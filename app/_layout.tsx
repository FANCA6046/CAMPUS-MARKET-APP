import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const isLoggedIn = false;
const AppLayout = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={isLoggedIn}>
          <Stack.Screen name="(protected)" />
        </Stack.Protected>
        <Stack.Protected guard={!isLoggedIn}>
          <Stack.Screen name="(unprotected)" />
        </Stack.Protected>
      </Stack>
    </SafeAreaView>
  );
};

export default AppLayout;
