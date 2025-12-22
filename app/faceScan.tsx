// import IdScanScreenFront from "@/components/idScanScreen/IdScanScreenFront";
import FaceOverlayMask from "@/components/faceScanScreen/FaceOverlayMask";
import { AntDesign } from "@expo/vector-icons";
import { Camera, CameraView } from "expo-camera";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FaceScanScreen = () => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  if (hasPermission === null) {
    return <View />;
  }
  if (hasPermission === false) {
    return <Text style={styles.noCameraText}>Нет доступа к камере.</Text>;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>Logo</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <AntDesign name="close" size={20} color="#C0C0C0" />
        </TouchableOpacity>
      </View>
      <Text style={styles.instructionText}>Take a Selfie</Text>

      <View style={styles.cameraContainer}>
        <CameraView style={StyleSheet.absoluteFill} facing="front" />

        <FaceOverlayMask />

        <View style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Get Closer</Text>
        </View>
      </View>

      {/* FOOTER CONTROLS */}
      <View style={styles.footerControls}>
        <TouchableOpacity style={styles.footerIcon}>
          <AntDesign name="reload" size={28} color="#1c84ceab" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.captureButton}>
          <View style={styles.captureButtonInner} />
        </TouchableOpacity>
        <View style={styles.footerIconPlaceholder} />
      </View>

      <Text style={styles.brandingText}>POWERED BY 🛡️ A U 1 0 T I X</Text>
    </SafeAreaView>
  );
};

export default FaceScanScreen;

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
    marginBottom: 20,
    fontWeight: "600",
    letterSpacing: 1,
  },
  cameraContainer: {
    flex: 1,
    overflow: "hidden",
    alignItems: "center",
    backgroundColor: "transparent",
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
    bottom: 30,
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
    lineHeight: 16 * 1.6,
    textAlign: "center",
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
    borderWidth: 1,
    borderColor: "#1c84ceab",

    // shadowRadius: 5,
    // ...Platform.select({
    //   // Стили для iOS
    //   ios: {
    //     shadowColor: "rgba(0,0,0,0.3)",
    //     shadowOffset: { width: 0, height: 4 },
    //     shadowOpacity: 0.6,
    //   },
    //   // Стили для Android
    //   android: {
    //     elevation: 8, // Тени на Android
    //   },
    // }),
  },
  footerIconPlaceholder: {
    width: 44, // Чтобы центрировать среднюю кнопку
    height: 44,
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: "#1c84ceab",
    justifyContent: "center",
    alignItems: "center",
  },
  captureButtonInner: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#1c84ceab",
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
