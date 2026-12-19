import { useAuth, useSignUp } from "@clerk/expo";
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

export default function SignUp() {
  const { signUp, errors, fetchStatus } = useSignUp();

  const { isSignedIn } = useAuth();

  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const loading = fetchStatus === "fetching";

  // if (signUp.status === "complete" || isSignedIn) {
  //   return null;
  // }

  const onSignupPress = async () => {
    const { error } = await signUp.password({
      emailAddress: email,
      password,
      firstName,
      lastName,
    });
    if (error) {
      // console.error(JSON.stringify(error.message, null, 2));
      alert(error.message);
      return;
    }

    if (!error) {
      const { error: verificationError } =
        await signUp.verifications.sendEmailCode();

      if (verificationError) {
        alert(verificationError.message);
        return;
      }
    }
  };

  const onVerifyPress = async () => {
    const { error } = await signUp.verifications.verifyEmailCode({
      code,
    });

    if (error) {
      alert(error.message);
      return;
    }

    if (signUp.status === "complete") {
      const { error: finalizeError } = await signUp.finalize({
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
  };

  if (
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0
  ) {
    return (
      <View className="flex-1 justify-center px-6 py-12">
        <Image
          source={require("../../../assets/images/ecribb.png")}
          className="w-32 h-20 mb-8"
          // resizeMode="contain"
        />
        <Text className="font-extrabold text-3xl text-gray-800 mg-2">
          Verify your Account{" "}
        </Text>
        <Text className="text-gray-500 mb-8">
          We have sent a verification code to {email}
        </Text>
        <View className="flex-row mb-4 gap-3 ">
          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 mb-4"
            placeholder="Enter Verification Code"
            placeholderTextColor="#9CA3AF"
            keyboardType="number-pad"
            value={code}
            onChangeText={setCode}
          />
          {errors.fields.code && (
            <Text className="text-red-500 mb-4">
              {errors.fields.code.message}
            </Text>
          )}
        </View>
        <TouchableOpacity
          onPress={onVerifyPress}
          disabled={loading}
          className="bg-blue-500 py-4 rounded-xl items-center mb-4"
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold">Verify</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => signUp.verifications.sendEmailCode()}
          disabled={loading}
          className="bg-blue-500 py-4 rounded-xl items-center mb-4"
        >
          <Text className="text-blue-400 font-bold">New code</Text>
        </TouchableOpacity>
      </View>
    );
  }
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
          Create Account
        </Text>
        <Text className="text-gray-500 mb-8">Find Your Dream Home Today</Text>
        <View className="flex-row mb-4 gap-3 ">
          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholder="First name"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="words"
            value={firstName}
            onChangeText={setFirstName}
          />
          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholder="Last name"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="words"
            value={lastName}
            onChangeText={setLastName}
          />
        </View>
        <TextInput
          className="border border-gray-300  px-4 py-3 rounded-xl mb-4"
          placeholder="example@gmail.com"
          placeholderTextColor="#9CA3AF"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        {errors.fields.emailAddress && (
          <Text className="text-red-500 mb-4">
            {errors.fields.emailAddress.message}
          </Text>
        )}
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
          onPress={onSignupPress}
          disabled={loading}
          className="bg-blue-500 py-4 rounded-xl items-center mb-4"
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold">Sign Up</Text>
          )}
        </TouchableOpacity>

        <View className="flex-row justify-center">
          <Text className="text-gray-500">Already have an account?</Text>
          <Link href={"/sign-in"}>
            <Text className="text-blue-600 font-semibold">Sign In</Text>
          </Link>
        </View>

        <View nativeID="clerk-captcha" />
      </View>
    </ScrollView>
  );
}
