import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ImageBackground, StyleSheet, TouchableOpacity } from "react-native";

export default function HeaderComponent({
  backButtonShow = true,
  HeaderTextComponent = <></>,
}) {
  const router = useRouter();
  const [backBtn, setBackBtn] = useState(true);

  useEffect(() => {
    setBackBtn(backButtonShow && router.canGoBack());
  }, [router, backButtonShow]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
  };

  return (
    <ImageBackground
      source={require("../assets/imgs/back2.png")} // 👈 your background image here
      style={styles.headerContainer}
      imageStyle={styles.headerImage}
      resizeMode="cover"
    >
      {backBtn && (
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
      )}
      {HeaderTextComponent}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    borderBottomLeftRadius: 40,
    paddingHorizontal: 30,
    paddingTop: 40,
    paddingBottom: 20,
    overflow: "hidden", // ensures rounded corners apply to image
  },
  headerImage: {
    borderBottomLeftRadius: 40,
  },
  backButton: {
    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    padding: 8,
    marginBottom: 10,
  },
});
