import { useAuth } from "@clerk/expo";
import { Redirect, Slot } from "expo-router";

export default function RootLayout() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return null;

  if (isLoaded && !isSignedIn) return <Redirect href={"/sign-up"} />;

  return <Slot />;
}
