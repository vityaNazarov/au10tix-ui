import {
  FRAME_HEIGHT,
  FRAME_WIDTH,
  X_START,
  Y_START,
} from "@/constants/scanConstants";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";

const { width } = Dimensions.get("window");
const CORNER_SIZE = 30; // Длина каждой стороны уголка
const CORNER_THICKNESS = 4; // Толщина линии
const CORNER_RADIUS = 20; // Скругления наружной рамки

const frameWidth = width * 0.94;
const innerFrameWidth = width * 0.87;
const innerFrameHeight = frameWidth * 0.54;

const IdScanScreenFront = () => {
  return (
    <View
      style={{
        position: "absolute",
        left: X_START, // ТОЧНОЕ СООТВЕТСТВИЕ КООРДИНАТАМ SVG-ВЫРЕЗА
        top: Y_START, // ТОЧНОЕ СООТВЕТСТВИЕ КООРДИНАТАМ SVG-ВЫРЕЗА
        width: FRAME_WIDTH,
        height: FRAME_HEIGHT,
        zIndex: 11, // Убедитесь, что он ПОВЕРХ маски (zIndex: 10)
      }}
    >
      <View style={styles.innerContent}>
        <View
          style={[
            styles.frame,
            { width: innerFrameWidth, height: innerFrameHeight },
          ]}
        >
          <View style={styles.frameContent}>
            <Feather name="user" size={frameWidth * 0.3} color="white" />
            <View style={styles.line} />
            <View style={[styles.line, { width: "90%" }]} />
          </View>
        </View>
      </View>

      <View style={[styles.corner, styles.topLeft]} />
      <View style={[styles.corner, styles.topRight]} />
      <View style={[styles.corner, styles.bottomLeft]} />
      <View style={[styles.corner, styles.bottomRight]} />
    </View>
  );
};

export default IdScanScreenFront;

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
