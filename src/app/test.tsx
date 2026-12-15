import { Text, View } from "react-native";
import "../global.css";

export default function TestScreen() {
  return (
    <View className="flex-1 bg-red-500 items-center justify-center">
      <Text className="text-white text-3xl font-bold">NativeWind Test</Text>
    </View>
  );
}
