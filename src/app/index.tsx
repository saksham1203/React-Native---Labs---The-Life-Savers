import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  const router = useRouter();
  const isLoggedIn = false; // change to false to test login redirect

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isLoggedIn) {
        router.replace("/(main)/dashboard");
      } else {
        router.replace("/(auth)/login");
      }
    }, 0); // delay redirection to avoid early navigation

    return () => clearTimeout(timeout);
  }, []);

  return null;
}
