import { useAuth } from "@clerk/expo";
import { Redirect, Stack } from "expo-router";

export default function AuthLayout() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return null;

  console.log("========== CLERK AUTH ==========");
  console.log("isLoaded:", isLoaded);
  console.log("isSignedIn:", isSignedIn);
  console.log("================================");

  if (isSignedIn) {
    return <Redirect href={"/"} />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
