import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";
// Добавляем Circle для овального выреза и бордера
import Svg, { Defs, Ellipse, Mask, Rect } from "react-native-svg";

import {
  FACE_OVAL_CENTER_X,
  FACE_OVAL_CENTER_Y,
  FACE_OVAL_RADIUS_X,
  FACE_OVAL_RADIUS_Y,
  OVAL_BORDER_WIDTH,
} from "@/constants/scanConstants"; // Импортируем новые константы

const { width, height } = Dimensions.get("window");

const FaceOverlayMask = () => {
  return (
    <View style={styles.maskContainer}>
      <Svg width={width} height={height}>
        <Defs>
          <Mask id="mask" x="0" y="0" width={width} height={height}>
            <Rect width="100%" height="100%" fill="white" />

            <Ellipse
              cx={FACE_OVAL_CENTER_X}
              cy={FACE_OVAL_CENTER_Y}
              rx={FACE_OVAL_RADIUS_X}
              ry={FACE_OVAL_RADIUS_Y}
              fill="black"
            />
          </Mask>
        </Defs>

        {/* 3. ЗАТЕМНЕНИЕ + ПРИМЕНЕНИЕ МАСКИ */}
        <Rect
          width="100%"
          height="100%"
          fill="rgba(0, 0, 0, 0.52)"
          mask="url(#mask)"
        />

        {/* 4. БЕЛЫЙ БОРДЕР (ОТДЕЛЬНЫЙ ЭЛЕМЕНТ ПОВЕРХ МАСКИ) */}
        <Ellipse
          cx={FACE_OVAL_CENTER_X}
          cy={FACE_OVAL_CENTER_Y}
          rx={FACE_OVAL_RADIUS_X}
          ry={FACE_OVAL_RADIUS_Y}
          fill="transparent" // Фон должен быть прозрачным
          stroke="white" // Белая рамка
          strokeWidth={OVAL_BORDER_WIDTH}
        />
      </Svg>
    </View>
  );
};

export default FaceOverlayMask;

const styles = StyleSheet.create({
  maskContainer: {
    position: "absolute",
    zIndex: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
