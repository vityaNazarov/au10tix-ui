import { AntDesign } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link, router } from "expo-router";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AddressWelcome = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>Logo</Text>
        {/* <Link href="/" asChild> */}
        <TouchableOpacity onPress={() => router.back()}>
          <AntDesign name="close" size={20} color="#C0C0C0" />
        </TouchableOpacity>
        {/* </Link> */}
      </View>
      <Text style={styles.instructionText}>Confirm Address</Text>
      <Text style={styles.instructionSubtext}>
        All we need now is to confirm your address
      </Text>

      <View style={styles.cameraContainer}>
        <Image
          style={styles.image}
          source={require("@/assets/images/adr.png")}
          contentFit="cover"
        />
      </View>

      {/* FOOTER CONTROLS */}
      <View style={styles.footerControls}>
        <Link href="/addressScan" asChild>
          <TouchableOpacity style={styles.startButton}>
            <Text style={styles.startButtonText}>Let&apos;s Go</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <Text style={styles.brandingText}>POWERED BY 🛡️ A U 1 0 T I X</Text>
    </SafeAreaView>
  );
};

export default AddressWelcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  logoText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    borderRadius: 20,
    padding: 4,
    textAlign: "center",
    backgroundColor: "#b4b4b4ff",
    width: 80,
    marginLeft: 140,
    letterSpacing: 3.5,
  },
  instructionText: {
    color: "#161616ff",
    fontSize: 18,
    textAlign: "center",
    marginTop: 20,
    marginBottom: 10,
    fontWeight: "600",
    letterSpacing: 1,
  },
  instructionSubtext: {
    color: "#161616ff",
    fontSize: 17,
    textAlign: "center",
    // marginTop: 20,
    marginBottom: 20,
    fontWeight: "300",
    letterSpacing: 0.5,
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    marginTop: 40,
    flex: 1,
    width: "90%",
    backgroundColor: "#fff",
  },
  camera: {
    ...StyleSheet.absoluteFillObject,
  },
  mainFrame: {
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 10,
    backgroundColor: "transparent",
    borderStyle: "solid",
    marginBottom: 70,
  },
  actionButton: {
    position: "absolute",
    zIndex: 20,
    alignItems: "center",
    bottom: 40,
    backgroundColor: "rgba(69, 70, 85, 0.68)",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    width: "95%",
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  footerControls: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 30,
  },
  footerIcon: {
    padding: 10,
    borderRadius: 30,
    backgroundColor: "#fff",

    shadowRadius: 5,
    ...Platform.select({
      // Стили для iOS
      ios: {
        shadowColor: "rgba(0,0,0,0.3)",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.6,
      },
      // Стили для Android
      android: {
        elevation: 8, // Тени на Android
      },
    }),
  },
  footerIconPlaceholder: {
    width: 44, // Чтобы центрировать среднюю кнопку
    height: 44,
  },
  startButton: {
    padding: 15,
    backgroundColor: "#1c84ceab",
    borderRadius: 30,
    marginBottom: 40,
  },
  startButtonText: {
    fontWeight: 700,
    fontSize: 20,
    color: "#fff",
  },
  captureButtonInner: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#dadadaff",
  },
  brandingText: {
    color: "#C0C0C0",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 10,
    letterSpacing: 3.7,
  },
  noCameraText: {
    color: "white",
    textAlign: "center",
    marginTop: 50,
  },
});
