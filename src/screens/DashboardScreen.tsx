import { View, Text } from "react-native";

export default function DashboardScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold text-blue-600">Dashboard</Text>
      <Text className="text-base text-gray-700 mt-2">
        Welcome to your lab admin dashboard!
      </Text>
    </View>
  );
}
