import { apiFetch } from "@/utils/apiClient";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  useEffect(() => {
    const checkUserLoginStatus = async () => {
      try {

        const res = await apiFetch<{ isAuthenticated?: boolean }>('/api/auth/check-auth', {
          method: 'GET',
        });
        console.log(res.data)
        if (res.ok && res.data?.isAuthenticated) {
          console.log('✅ User is authenticated');
          router.replace("/dashboard/page");
        } else {
          console.log('❌ User not authenticated');
          router.replace("/auth/login");
        }
      } catch (error) {
        console.error('Error checking auth:', error);
        Alert.alert('Error', 'Unable to check login status');
      }
    };

    checkUserLoginStatus();
  }, []);
  return (
    <ImageBackground
      source={require("../assets/imgs/background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.content}>
        <Text style={styles.text}>Kapad Taga</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 42,
    fontWeight: '900',
  },
});
