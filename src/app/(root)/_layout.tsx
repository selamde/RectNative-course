import { useAuth } from "@clerk/react";
import { Redirect, Slot } from "expo-router";

export default function RootLayout() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return null;

  if (isSignedIn) return <Redirect href={"/"} />;

  return <Slot />;
}
