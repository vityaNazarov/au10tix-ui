import React from "react";
import { Animated, StyleSheet } from "react-native";

const FooterAnimatedBorder = ({
  borderOpacity,
}: {
  borderOpacity: Animated.AnimatedValue;
}) => {
  return (
    <Animated.View
      style={[styles.animatedBorder, { opacity: borderOpacity }]}
    />
  );
};

const styles = StyleSheet.create({
  animatedBorder: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    borderTopWidth: 5,
    borderTopColor: "#ffffffff",
    shadowColor: "#000000ff",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 2.5,
    elevation: 0,
  },
});

export default FooterAnimatedBorder;
