import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// --- ОНОВЛЕНИЙ КОМПОНЕНТ ІНПУТУ З ЧЕРВОНОЮ ЗІРОЧКОЮ ---
const DynamicOutlinedInput = ({
  label,
  placeholder,
  required,
  value,
  onChangeText,
  style,
}: any) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [isFocused, value]);

  const labelStyle = {
    opacity: animatedValue,
    transform: [
      {
        translateY: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [10, 0],
        }),
      },
    ],
  };

  return (
    <View
      style={[
        styles.inputWrapper,
        style,
        {
          borderColor: isFocused ? "#483D8B" : "#DFE6E9",
          borderWidth: isFocused ? 1.5 : 1,
        },
      ]}
    >
      {/* Мітка на бордері (з'являється при фокусі/тексті) */}
      <Animated.View style={[styles.labelContainer, labelStyle]}>
        <Text style={styles.outlinedLabel}>
          {label}
          {required && <Text style={styles.requiredStar}>*</Text>}
        </Text>
      </Animated.View>

      {/* Кастомний плейсхолдер з червоною зірочкою (зникає при фокусі/тексті) */}
      {!isFocused && !value && (
        <View style={styles.placeholderOverlay} pointerEvents="none">
          <Text style={styles.placeholderBaseText}>
            {placeholder}
            {required && <Text style={styles.requiredStar}>*</Text>}
          </Text>
        </View>
      )}

      <TextInput
        style={styles.outlinedTextInput}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        // Стандартний плейсхолдер тепер порожній, бо ми намалювали свій
        placeholder=""
      />
    </View>
  );
};

// --- ОСНОВНИЙ КОМПОНЕНТ ---
const PersonalInformationForm = () => {
  const insets = useSafeAreaInsets();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  });

  const isFormValid =
    form.firstName.trim() !== "" &&
    form.lastName.trim() !== "" &&
    form.street.trim() !== "" &&
    form.country.trim() !== "";

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header title="Personal Information" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* <Text style={styles.sectionTitle}>Personal Information</Text> */}

          <View style={styles.row}>
            <DynamicOutlinedInput
              label="First Name"
              placeholder="First Name"
              required
              value={form.firstName}
              onChangeText={(v: string) => updateField("firstName", v)}
              style={{ flex: 1, marginRight: 8 }}
            />
            <DynamicOutlinedInput
              label="Last Name"
              placeholder="Last Name"
              required
              value={form.lastName}
              onChangeText={(v: string) => updateField("lastName", v)}
              style={{ flex: 1, marginLeft: 8 }}
            />
          </View>

          <DynamicOutlinedInput
            label="Street"
            placeholder="Street"
            required
            value={form.street}
            onChangeText={(v: string) => updateField("street", v)}
            style={styles.fullWidthInput}
          />

          <View style={styles.row}>
            <DynamicOutlinedInput
              label="City"
              placeholder="City"
              value={form.city}
              onChangeText={(v: string) => updateField("city", v)}
              style={{ flex: 1, marginRight: 8 }}
            />
            <DynamicOutlinedInput
              label="State"
              placeholder="State"
              value={form.state}
              onChangeText={(v: string) => updateField("state", v)}
              style={{ flex: 1, marginLeft: 8 }}
            />
          </View>

          <View style={styles.row}>
            <DynamicOutlinedInput
              label="Zip Code"
              placeholder="Zip Code"
              value={form.zipCode}
              onChangeText={(v: string) => updateField("zipCode", v)}
              style={{ flex: 1, marginRight: 8 }}
            />
            <DynamicOutlinedInput
              label="Country"
              placeholder="Country"
              required
              value={form.country}
              onChangeText={(v: string) => updateField("country", v)}
              style={{ flex: 1, marginLeft: 8 }}
            />
          </View>
        </ScrollView>

        {/* <View style={[styles.footer, { paddingBottom: insets.bottom + 10 }]}>
          <TouchableOpacity
            disabled={!isFormValid}
            activeOpacity={0.7}
            style={[
              styles.saveButton,
              { backgroundColor: isFormValid ? "#5D9CEC" : "#F0F2F5" },
            ]}
          >
            <Text
              style={[
                styles.saveButtonText,
                { color: isFormValid ? "#FFFFFF" : "#B2BEC3" },
              ]}
            >
              Save
            </Text>
          </TouchableOpacity>
        </View> */}
        <Footer
          handleButton={() =>
            Alert.alert("Success", "Form submitted successfully!")
          }
          title="Save"
          disabled={!isFormValid}
        >
          {/* <FooterAnimatedBorder borderOpacity={borderOpacity} /> */}
        </Footer>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  logoText: {
    color: "white",
    fontSize: 18,
    fontWeight: 500,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: "#b4b4b4",
    letterSpacing: 3.5,
    overflow: "hidden",
  },
  backButton: {
    padding: 4,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3436",
    marginBottom: 30,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  fullWidthInput: {
    width: "100%",
    marginBottom: 25,
  },
  inputWrapper: {
    height: 56,
    position: "relative",
    justifyContent: "center",
    paddingHorizontal: 14,
    backgroundColor: "#FFFFFF",
  },
  labelContainer: {
    position: "absolute",
    top: -9,
    left: 10,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 4,
    zIndex: 2,
  },
  outlinedLabel: {
    fontSize: 12,
    color: "#483D8B",
    fontWeight: "500",
  },
  requiredStar: {
    color: "#E74C3C", // Червоний колір зірочки
  },
  placeholderOverlay: {
    position: "absolute",
    left: 14,
    zIndex: 1,
  },
  placeholderBaseText: {
    fontSize: 16,
    color: "#C0C0C0",
  },
  outlinedTextInput: {
    fontSize: 16,
    color: "#2D3436",
    zIndex: 3,
    width: "100%",
    height: "100%",
  },
  footer: {
    marginTop: 20,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  saveButton: {
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 30,
    alignItems: "center",
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default PersonalInformationForm;
