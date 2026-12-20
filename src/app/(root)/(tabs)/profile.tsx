import { useClerk } from "@clerk/expo";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const router = useRouter();

  const { signOut } = useClerk();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("/sign-in");
    } catch (error) {
      console.error("Error", error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50 p-4">
      <Text>ProfileScreen</Text>
      <TouchableOpacity
        className="bg-blue-500 px-4 py-2 rounded-xl mt-6"
        onPress={handleSignOut}
      >
        <Text className="text-white font-semibold">Logout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
