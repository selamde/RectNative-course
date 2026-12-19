import { useAuth } from "@clerk/expo";
import { Redirect, Slot } from "expo-router";

export default function RootLayout() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return null;

  console.log({ isLoaded, isSignedIn });

  if (!isSignedIn) return <Redirect href={"/(auth)/sign-up"} />;

  return <Slot />;
}
