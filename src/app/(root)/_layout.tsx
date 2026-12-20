import { useAuth } from "@clerk/expo";
import { Redirect, Slot } from "expo-router";
import { useUserSync } from "../../../hooks/useUserSync";

export default function RootLayout() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return null;

  console.log("========== CLERK AUTH ==========");
  console.log("isLoaded:", isLoaded);
  console.log("isSignedIn:", isSignedIn);
  console.log("================================");

  useUserSync();

  if (!isSignedIn) return <Redirect href={"/(auth)/sign-up"} />;

  // return isSignedIn ? <Slot /> : <Redirect href={"/sign-up"} />;

  return <Slot />;
}
