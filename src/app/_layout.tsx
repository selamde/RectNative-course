// // import * as SplashScreen from "expo-splash-screen";
// import { Slot } from "expo-router";
// import "../global.css";

// // SplashScreen.preventAutoHideAsync();

// // const properties = [
// //   { id: 1, title: "Modern Vila", city: "Addis Ababa", price: "ETB 20,000" },
// //   { id: 2, title: "Duplex", city: "Adama", price: "ETB 100,000" },
// //   { id: 3, title: "Studio", city: "Bishoftu", price: "ETB 20,000" },
// //   { id: 4, title: "Modern Vila", city: "Addis Ababa", price: "ETB 20,000" },
// //   { id: 5, title: "Duplex", city: "Adama", price: "ETB 100,000" },
// //   { id: 6, title: "Studio", city: "Bishoftu", price: "ETB 20,000" },
// //   { id: 7, title: "Modern Vila", city: "Addis Ababa", price: "ETB 20,000" },
// //   { id: 8, title: "Duplex", city: "Adama", price: "ETB 100,000" },
// //   { id: 9, title: "Studio", city: "Bishoftu", price: "ETB 20,000" },
// //   { id: 10, title: "Modern Vila", city: "Addis Ababa", price: "ETB 20,000" },
// //   { id: 11, title: "Duplex", city: "Adama", price: "ETB 100,000" },
// //   { id: 12, title: "Studio", city: "Bishoftu", price: "ETB 20,000" },
// // ];

// export default function TabLayout() {
//   // const colorScheme = useColorScheme();
//   return (
//     // <SafeAreaView className="p-4 bg-white flex-1">
//     //   <View
//     //     style={{
//     //       padding: 16,
//     //     }}
//     //   >
//     //     <Text>My first React Native App!!</Text>
//     //     <TextInput
//     //       placeholder="Search here..."
//     //       placeholderTextColor="#999"
//     //       style={{
//     //         borderWidth: 1,
//     //         borderColor: "#ddd",
//     //         borderRadius: 8,
//     //         padding: 10,
//     //         marginTop: 12,
//     //       }}
//     //       className="border-1 border-green-400"
//     //     />

//     //     <TouchableOpacity
//     //       onPress={() => alert("Searching...")}
//     //       style={{
//     //         backgroundColor: "#2563EB",
//     //         padding: 12,
//     //         borderRadius: 8,
//     //         marginTop: 10,
//     //         alignItems: "center",
//     //       }}
//     //     >
//     //       <Text style={{ color: "#fff", fontWeight: "bold" }}>Search</Text>
//     //     </TouchableOpacity>

//     //     <FlatList
//     //       data={properties}
//     //       keyExtractor={(item) => item.id.toString()}
//     //       contentContainerStyle={{ padding: 16 }}
//     //       renderItem={({ item }) => (
//     //         <View
//     //           style={{
//     //             backgroundColor: "#f9f9f9",
//     //             padding: 12,
//     //             borderRadius: 10,
//     //             marginBottom: 10,
//     //           }}
//     //         >
//     //           <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
//     //           <Text style={{ color: "#666" }}>{item.city}</Text>
//     //           <Text style={{ color: "#2563EB" }}>{item.price}</Text>
//     //         </View>
//     //       )}
//     //     />
//     //   </View>
//     // </SafeAreaView>

//     <Slot />
//   );
// }

import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { Slot } from "expo-router";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error("Add your Clerk Publishable Key to the .env file");
}

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <Slot />
    </ClerkProvider>
  );
}
