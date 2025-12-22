import {
  CORNER_SIZE,
  CORNER_THICKNESS,
  FRAME_ADDRESS_HEIGHT,
  FRAME_ADDRESS_WIDTH,
  X_START,
  Y_START,
} from "@/constants/scanConstants";
import React from "react";
import { StyleSheet, View } from "react-native";

const CORNER_RADIUS = 20; // Скругления наружной рамки

const DocumentScanScreen = () => {
  return (
    <View
      style={{
        position: "absolute",
        left: X_START, // ТОЧНОЕ СООТВЕТСТВИЕ КООРДИНАТАМ SVG-ВЫРЕЗА
        top: Y_START, // ТОЧНОЕ СООТВЕТСТВИЕ КООРДИНАТАМ SVG-ВЫРЕЗА
        width: FRAME_ADDRESS_WIDTH,
        height: FRAME_ADDRESS_HEIGHT,
        zIndex: 11, // Убедитесь, что он ПОВЕРХ маски (zIndex: 10)
        marginTop: -35,
      }}
    >
      <View style={[styles.corner, styles.topLeft]} />
      <View style={[styles.corner, styles.topRight]} />
      <View style={[styles.corner, styles.bottomLeft]} />
      <View style={[styles.corner, styles.bottomRight]} />
    </View>
  );
};

export default DocumentScanScreen;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  frame: {
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 10,
    backgroundColor: "transparent",
  },
  frameContent: {
    position: "absolute",
    top: 20,
    left: 40,
    gap: 10,
  },
  corner: {
    position: "absolute",
    height: CORNER_SIZE,
    width: CORNER_SIZE,
    borderColor: "white",
    borderStyle: "solid",
  },
  line: {
    width: "50%",
    height: 3,
    backgroundColor: "white",
    marginTop: 8,
    borderRadius: 1,
  },
  frameContainer: {
    width: "93%",
    height: "55%",
    position: "relative",
    marginBottom: 60,
  },
  innerContent: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },
  topLeft: {
    top: -CORNER_THICKNESS / 2,
    left: -CORNER_THICKNESS / 2,
    borderTopWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
    borderTopLeftRadius: CORNER_RADIUS,
  },
  topRight: {
    top: -CORNER_THICKNESS / 2,
    right: -CORNER_THICKNESS / 2,
    borderTopWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
    borderTopRightRadius: CORNER_RADIUS,
  },
  bottomLeft: {
    bottom: -CORNER_THICKNESS / 2,
    left: -CORNER_THICKNESS / 2,
    borderBottomWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
    borderBottomLeftRadius: CORNER_RADIUS,
  },
  bottomRight: {
    bottom: -CORNER_THICKNESS / 2,
    right: -CORNER_THICKNESS / 2,
    borderBottomWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
    borderBottomRightRadius: CORNER_RADIUS,
  },
});
