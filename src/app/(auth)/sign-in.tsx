import { useSignIn } from "@clerk/expo";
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
  // const { isSignedIn, isLoaded } = useAuth();

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const loading = fetchStatus === "fetching";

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
          navigate: ({ session, decorateUrl }) => {
            if (session?.currentTask) {
              console.log(session?.currentTask);
              return;
            }

            const url = decorateUrl("/");
            router.replace(url as any);
          },
        });
        if (finalizeError) {
          alert(finalizeError.message);
          console.log(finalizeError.message);
          return;
        }
      } else if (signIn.status === "needs_second_factor") {
        //incase we added a phone
        await signIn.mfa.sendPhoneCode();
      } else if (signIn.status === "needs_client_trust") {
        //if we are signin with another device
        const emailCodeFactor = signIn.supportedSecondFactors.find(
          (factor) => factor.strategy === "email_code",
        );

        if (emailCodeFactor) {
          signIn.mfa.sendEmailCode();
        } else {
          console.error("Sign-In atempt not complete!");
        }
      }
    } catch (error: any) {
      alert(error.message || "Signed In failed!");
    }
  };

  const onVerifyPress = async () => {
    const { error } = await signIn.mfa.verifyEmailCode({
      code,
    });

    if (error) {
      alert(error.message);
      return;
    }

    if (signIn.status === "complete") {
      const { error: finalizeError } = await signIn.finalize({
        navigate: ({ session, decorateUrl }) => {
          if (session?.currentTask) {
            console.log(session?.currentTask);
            return;
          }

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

  if (signIn.status === "needs_client_trust") {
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
          onPress={() => signIn.mfa.sendEmailCode()}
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
