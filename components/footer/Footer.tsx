import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface IFooterProps {
  handleButton?: () => void;
  children?: React.ReactNode;
  title?: string;
  disabled?: boolean;
}

const Footer = ({
  handleButton,
  children,
  title,
  disabled = false,
}: IFooterProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.footer,
        { paddingBottom: insets.bottom > 0 ? insets.bottom : 20 },
      ]}
    >
      {children}
      {handleButton && title && (
        <TouchableOpacity
          style={[
            styles.continueButton,
            disabled && styles.continueButtonDisabled,
          ]}
          onPress={handleButton}
          disabled={disabled}
          activeOpacity={disabled ? 1 : 0.7}
        >
          <Text
            style={[
              styles.continueButtonText,
              disabled && styles.continueButtonTextDisabled,
            ]}
          >
            {title}
          </Text>
        </TouchableOpacity>
      )}
      <View style={styles.poweredByContainer}>
        <Image
          source={require("../../assets/images/footer-logo.png")}
          style={{ width: 194, height: 18, resizeMode: "contain" }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    gap: 40,
    paddingHorizontal: 24,
    paddingTop: 19,
    backgroundColor: "#FFFFFF",
    position: "relative",
  },
  continueButton: {
    backgroundColor: "#63A8F9",
    paddingVertical: 15,
    paddingHorizontal: 24,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    // iOS shadow
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    // Android shadow
    elevation: 2,
  },
  continueButtonDisabled: {
    backgroundColor: "#C8D9F0",
    shadowOpacity: 0,
    elevation: 0,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  continueButtonTextDisabled: {
    color: "#FFFFFFAA",
  },
  poweredByContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Footer;
