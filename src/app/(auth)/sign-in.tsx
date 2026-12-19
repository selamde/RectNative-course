import { useAuth, useClerk, useSignIn } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SignIn() {
  const { signIn, errors, fetchStatus } = useSignIn();
  const { isSignedIn, isLoaded } = useAuth();
  const { signOut } = useClerk();

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loading = fetchStatus === "fetching";

  // useEffect(() => {
  //   if (isLoaded && isSignedIn) {
  //     router.replace("/");
  //   }
  // }, [isLoaded, isSignedIn, router]);

  // if (isLoaded || isSignedIn) {
  //   return null;
  // }

  const onSignInPress = async () => {
    try {
      const { error } = await signIn.password({
        emailAddress: email,
        password,
      });

      if (error) {
        alert(error.message);
        return;
      }

      if (signIn.status === "complete") {
        const { error: finalizeError } = await signIn.finalize({
          navigate: ({ decorateUrl }) => {
            const url = decorateUrl("/");
            router.replace(url as any);
          },
        });
        if (finalizeError) {
          alert(finalizeError.message);
          return;
        }
      }
    } catch (error: any) {
      alert(error.message || "Signed In failed!");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      className="bg-white"
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 justify-center px-6 py-12">
        <Image
          source={require("../../../assets/images/ecribb.png")}
          className="w-32 h-20 mb-8"
          // resizeMode="contain"
        />
        <Text className="font-extrabold text-3xl text-gray-800 mg-2">
          Sign In
        </Text>
        <Text className="text-gray-500 mb-8">Find Your Dream Home Today</Text>

        <TextInput
          className="border border-gray-300  px-4 py-3 rounded-xl mb-4"
          placeholder="example@gmail.com"
          placeholderTextColor="#9CA3AF"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        {/* {errors.fields.emailAddress && (
          <Text className="text-red-500 mb-4">
            {errors.fields.emailAddress.message}
          </Text>
        )} */}
        <TextInput
          className="border border-gray-300  px-4 py-3 rounded-xl mb-6"
          placeholder="password"
          placeholderTextColor="#9CA3AF"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {errors.fields.password && (
          <Text className="text-red-500 mb-4">
            {errors.fields.password.message}
          </Text>
        )}

        <TouchableOpacity
          onPress={onSignInPress}
          disabled={loading}
          className="bg-blue-500 py-4 rounded-xl items-center mb-4"
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold">Sign In</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => signOut()}>
          <Text>Logout</Text>
        </TouchableOpacity>

        <View className="flex-row justify-center">
          <Text className="text-gray-500">Don't have an account?</Text>
          <Link href={"/sign-up"}>
            <Text className="text-blue-600 font-semibold">Sign Up</Text>
          </Link>
        </View>

        <View nativeID="clerk-captcha" />
      </View>
    </ScrollView>
  );
}
