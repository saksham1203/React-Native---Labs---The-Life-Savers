import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5"; // For 'user-shield'
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Linking, Text, TouchableOpacity, View } from "react-native";

export default function Footer() {
  const navigation = useNavigation();

  const openLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  return (
    <View className="w-full py-2 px-4 bg-white border-t border-gray-300 flex-row justify-between items-center z-10">
      <View className="flex-1">
        <Text className="text-gray-800 text-sm">
          © {new Date().getFullYear()} <Text className="text-red-600 font-bold">The Life Savers</Text>. All rights reserved.
        </Text>
      </View>

      <View className="flex-row items-center space-x-4">
        {/* Privacy Policy (in-app navigation) */}
        <TouchableOpacity
          className="ml-2"
          onPress={() => navigation.navigate("PrivacyPolicy" as never)}
          accessibilityLabel="Privacy Policy"
        >
          <FontAwesome5 name="user-shield" size={24} className="text-gray-800" />
        </TouchableOpacity>

        {/* Facebook */}
        <TouchableOpacity
          className="ml-2"
          onPress={() =>
            openLink("https://www.facebook.com/thelifesavers.official?mibextid=LQQJ4d")
          }
          accessibilityLabel="Facebook"
        >
          <FontAwesome name="facebook-square" size={24} className="text-gray-800" />
        </TouchableOpacity>

        {/* YouTube */}
        <TouchableOpacity
          className="ml-2"
          onPress={() =>
            openLink("https://youtube.com/@thelifesavers.officials?si=MuZrUQREdDAPXoGY")
          }
          accessibilityLabel="YouTube"
        >
          <FontAwesome name="youtube-play" size={24} className="text-gray-800" />
        </TouchableOpacity>

        {/* Instagram */}
        <TouchableOpacity
          className="ml-2"
          onPress={() =>
            openLink("https://www.instagram.com/thelifesavers.official/profilecard/?igsh=aGhncG5id2c1cmxh")
          }
          accessibilityLabel="Instagram"
        >
          <FontAwesome name="instagram" size={24} className="text-gray-800" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
