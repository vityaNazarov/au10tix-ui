import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";

import {
  FRAME_ADDRESS_HEIGHT,
  FRAME_ADDRESS_WIDTH,
  FRAME_CORNER_RADIUS,
  X_START,
  Y_START,
} from "@/constants/scanConstants";
import Svg, { Defs, Mask, Rect } from "react-native-svg";

const { width, height } = Dimensions.get("window");

const AddressOverlayMask = () => {
  return (
    <View style={styles.maskContainer}>
      <Svg width={width} height={height}>
        <Defs>
          <Mask id="mask" x="0" y="0" width={width} height={height}>
            <Rect width="100%" height="100%" fill="white" />

            <Rect
              x={X_START}
              y={Y_START}
              width={FRAME_ADDRESS_WIDTH}
              height={FRAME_ADDRESS_HEIGHT}
              rx={FRAME_CORNER_RADIUS}
              ry={FRAME_CORNER_RADIUS}
              fill="black" // Цвет 'black' делает вырез прозрачным в маске
            />
          </Mask>
        </Defs>

        <Rect
          width="100%"
          height="100%"
          fill="rgba(0, 0, 0, 0.52)"
          mask="url(#mask)"
        />
      </Svg>
    </View>
  );
};

export default AddressOverlayMask;

const styles = StyleSheet.create({
  maskContainer: {
    position: "absolute",
    zIndex: 10,
    // justifyContent: "center",
    // alignItems: "center",
    marginTop: -35,
  },
});
