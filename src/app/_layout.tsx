import { Stack } from "expo-router";
import { View, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function RootLayout() {
  const colorScheme = useColorScheme(); // 'light' | 'dark' | null
  
  // Decide background based on theme
  const bgClass = colorScheme === "dark" ? "bg-black" : "bg-white";

  return (
    <SafeAreaView className={`flex-1 ${bgClass}`}>
      <Header />
      <View className="flex-1">
        <Stack screenOptions={{ headerShown: false }} />
      </View>
      <Footer />
    </SafeAreaView>
  );
}
