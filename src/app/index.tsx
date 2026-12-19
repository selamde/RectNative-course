import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";

export default function index() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return null;

  // if (isLoaded && isSignedIn) {
  //   return <Redirect href="/(root)/(tabs)" />;
  // }

  // if (isLoaded && !isSignedIn) {
  //   return <Redirect href="/sign-in" />;
  // }

  return isSignedIn ? (
    <Redirect href={"/(root)/(tabs)"} />
  ) : (
    <Redirect href={"/(auth)/sign-up"} />
  );
}
