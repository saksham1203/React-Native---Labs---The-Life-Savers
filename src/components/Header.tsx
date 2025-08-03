import {
  Feather,
  FontAwesome,
  FontAwesome5
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";

const Header = () => {
  const router = useRouter();
  const [isSidebarVisible, setSidebarVisible] = useState(false);

  const isAuthenticated = false; // hardcoded
  const user = {
    firstName: "John",
    lastName: "Doe",
  };

  const toggleSidebar = () => setSidebarVisible(!isSidebarVisible);

  const navigate = (path: string) => {
    toggleSidebar();
    router.push(path as any);
  };

  return (
    <View className="w-full py-2 px-4 bg-white border-b border-gray-300 flex-row justify-between items-center z-10">
      {/* Logo and Title */}
      <View className="flex-row items-center">
        <Image
          source={{
            uri: "https://res.cloudinary.com/dqm7wf4zi/image/upload/v1734541684/thelifesaverslogo_odohxz.png",
          }}
          className="h-9 w-9"
          resizeMode="contain"
        />
        <Text className="ml-2 text-lg font-bold text-gray-800">The Life Savers</Text>
      </View>

      {/* Right Side */}
      <View className="flex-row items-center space-x-4">
        <TouchableOpacity>
          <Feather name="bell" size={22} color="#333" />
        </TouchableOpacity>

        {!isAuthenticated ? (
          <TouchableOpacity onPress={toggleSidebar}>
            <Feather name="menu" size={28} color="#333" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={toggleSidebar}>
            <View className="bg-gray-800 rounded-full h-9 w-9 items-center justify-center">
              <Text className="text-white font-bold">
                {user.firstName[0]}
                {user.lastName[0]}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      </View>

      {/* Sidebar Modal */}
      <Modal
        visible={isSidebarVisible}
        animationType="slide"
        transparent
        onRequestClose={toggleSidebar}
      >
        <View className="flex-1 bg-black/30 justify-end">
          <View className="bg-white p-5 rounded-t-2xl max-h-[80%]">
            {/* Close Button */}
            <View className="items-end">
              <TouchableOpacity onPress={toggleSidebar}>
                <Feather name="x" size={26} color="#333" />
              </TouchableOpacity>
            </View>

            <Text className="text-2xl font-bold mt-2 mb-4">
              {isAuthenticated ? "Explore More" : "Quick Access"}
            </Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              {isAuthenticated ? (
                <>
                  <SidebarButton icon={<Feather name="search" size={20} />} label="Find Donors" onPress={() => navigate("/dashboard")} />
                  <SidebarButton icon={<FontAwesome5 name="user-edit" size={20} />} label="Edit Profile" onPress={() => navigate("/profile")} />
                  <SidebarButton icon={<Feather name="message-circle" size={20} />} label="Community Chat" onPress={() => navigate("/community")} />
                  <SidebarButton icon={<FontAwesome name="book" size={20} />} label="Blogs" onPress={() => navigate("/blogs")} />
                  <SidebarButton icon={<Feather name="mail" size={20} />} label="Contact Us" onPress={() => navigate("/contact-us")} />
                  <SidebarButton icon={<Feather name="info" size={20} />} label="About Us" onPress={() => navigate("/about-us")} />
                  <SidebarButton icon={<FontAwesome5 name="tint" size={20} />} label="Learn About Donation" onPress={() => navigate("/learn-about-donation")} />
                  <SidebarButton icon={<Feather name="file-text" size={20} />} label="Terms and Conditions" onPress={() => navigate("/terms-and-conditions")} />
                  <SidebarButton icon={<Feather name="shield" size={20} />} label="Privacy Policy" onPress={() => navigate("/privacy-policy")} />
                  <SidebarButton icon={<Feather name="log-out" size={20} />} label="Logout" onPress={() => navigate("/login")} />
                </>
              ) : (
                <>
                  <SidebarButton icon={<Feather name="log-in" size={20} />} label="Login" onPress={() => navigate("/login")} />
                  <SidebarButton icon={<Feather name="user-plus" size={20} />} label="Register" onPress={() => navigate("/register")} />
                  <SidebarButton icon={<FontAwesome5 name="tint" size={20} />} label="Learn About Donation" onPress={() => navigate("/learn-about-donation")} />
                  <SidebarButton icon={<FontAwesome name="book" size={20} />} label="Blogs" onPress={() => navigate("/blogs")} />
                  <SidebarButton icon={<Feather name="info" size={20} />} label="About Us" onPress={() => navigate("/about-us")} />
                  <SidebarButton icon={<Feather name="mail" size={20} />} label="Contact Us" onPress={() => navigate("/contact-us")} />
                  <SidebarButton icon={<Feather name="file-text" size={20} />} label="Terms and Conditions" onPress={() => navigate("/terms-and-conditions")} />
                  <SidebarButton icon={<Feather name="shield" size={20} />} label="Privacy Policy" onPress={() => navigate("/privacy-policy")} />
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const SidebarButton = ({ icon, label, onPress }: any) => (
  <TouchableOpacity
    className="flex-row items-center py-3"
    onPress={onPress}
  >
    {icon}
    <Text className="ml-3 text-base text-gray-800">{label}</Text>
  </TouchableOpacity>
);

export default Header;
