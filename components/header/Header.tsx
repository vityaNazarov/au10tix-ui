import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface IHeaderProps {
  title?: string;
  children?: React.ReactNode;
}

const Header = ({ title, children }: IHeaderProps) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.headerLogoContent}>
        <Text style={styles.logoText}>Logo</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerCloseButton}
        >
          <AntDesign name="close" size={20} color="#181244" />
        </TouchableOpacity>
      </View>

      {title ? (
        <View style={styles.headerTitleContainer}>
          <Text style={styles.title}>{title} </Text>
          {children && <Text style={styles.subtitle}>{children}</Text>}
        </View>
      ) : (
        <View style={styles.emptyView}></View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerCloseButton: {
    position: "absolute",
    right: 24,
  },
  headerLogoContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    color: "white",
    fontSize: 18,
    fontWeight: 500,
    borderRadius: 20,
    marginTop: 5,
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: "#ACB5BD",
    letterSpacing: 3.5,
  },
  headerContainer: {
    gap: 24,
  },
  emptyView: {
    // height: 10,
  },
  headerTitleContainer: {
    gap: 6,
    marginBottom: 18,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#181244",
    textAlign: "center",
  },
  subtitle: {
    paddingHorizontal: 26,
    fontSize: 17,
    fontWeight: "300",
    color: "#181244",
    textAlign: "center",
    lineHeight: 28,
    letterSpacing: 0.9,
  },
});

export default Header;
