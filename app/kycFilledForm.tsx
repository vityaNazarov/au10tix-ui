import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { Calendar, MapPin, ShieldCheck } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type FormFields =
  | "firstName"
  | "lastName"
  | "dateOfBirth"
  | "address"
  | "e-mail"
  | "phone";

const FIELD_CONFIG: Record<
  FormFields,
  { label: string; required: boolean; errorText?: string }
> = {
  firstName: {
    label: "First Name",
    required: true,
    errorText: "Please fill out your name",
  },
  lastName: {
    label: "Last Name",
    required: true,
    errorText: "Please fill out your surename",
  },
  dateOfBirth: {
    label: "Date Of Birth",
    required: true,
    errorText: "Please fill out your date of birth",
  },
  address: {
    label: "Address",
    required: true,
    errorText: "Please fill out your address",
  },
  "e-mail": {
    label: "E-mail",
    required: false,
  },
  phone: {
    label: "Phone",
    required: false,
  },
} as const;

const KycFilledForm = () => {
  const insets = useSafeAreaInsets();
  const [errors, setErrors] = useState<{
    firstName?: boolean;
    lastName?: boolean;
    dateOfBirth?: boolean;
    address?: boolean;
  }>({});
  const [scrollViewHeight, setScrollViewHeight] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);
  const borderOpacity = useRef(new Animated.Value(0)).current;
  const isAtBottomRef = useRef(false);

  // --- STATE & REFS ---
  const [formData, setFormData] = useState({
    firstName: "Oleh",
    lastName: "Covalets",
    dateOfBirth: "APR 09, 1994",
    address: "1 VIRTUAL DRIVE 76102-4562 KYIV UKRAINE",
    "e-mail": "aug@qwe.com",
    phone: "000-000-0777",
  });

  const handleContinue = () => {
    const newErrors: Record<string, boolean> = {};

    Object.keys(FIELD_CONFIG).forEach((field) => {
      const config = FIELD_CONFIG[field as keyof typeof FIELD_CONFIG];

      if (config.required) {
        newErrors[field] = !formData[field as keyof typeof formData]?.trim();
      }
    });

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) return;

    Alert.alert("Success", "Form submitted successfully!");
  };

  const toggleBorder = (show: boolean) => {
    Animated.timing(borderOpacity, {
      toValue: show ? 1 : 0,
      duration: 300, // Швидкість появи/зникнення
      useNativeDriver: true, // Використання нативного рушія для плавності
    }).start();
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;

    const currentPosition = contentOffset.y + layoutMeasurement.height;
    const totalContentHeight = contentSize.height - 10;
    const hasScrollableContent = contentSize.height > layoutMeasurement.height;

    // Якщо контент не скролиться, бордер завжди 0
    if (!hasScrollableContent) {
      if (isAtBottomRef.current !== true) {
        isAtBottomRef.current = true;
        toggleBorder(false);
      }
      return;
    }

    // Визначаємо стан: внизу чи ні
    const isNowAtBottom = currentPosition >= totalContentHeight;

    if (isNowAtBottom !== isAtBottomRef.current) {
      isAtBottomRef.current = isNowAtBottom;
      toggleBorder(!isNowAtBottom);
    }
  };

  // Початкова ініціалізація бордера при завантаженні контенту
  useEffect(() => {
    if (contentHeight > scrollViewHeight) {
      toggleBorder(true);
      isAtBottomRef.current = false;
    } else {
      toggleBorder(false);
      isAtBottomRef.current = true;
    }
  }, [contentHeight, scrollViewHeight]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={{ width: 24 }} />
        <Text style={styles.logoText}>Logo</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <AntDesign name="close" size={20} color="#C0C0C0" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          onScroll={handleScroll}
          scrollEventThrottle={16}
          onLayout={(e) => setScrollViewHeight(e.nativeEvent.layout.height)}
          onContentSizeChange={(_, height) => setContentHeight(height)}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Check & fill your data</Text>
          <Text style={styles.subtitle}>
            Please make sure the data we collected from your document matches.
          </Text>

          {Object.values(errors).some(Boolean) && (
            <Text style={styles.mainErrorText}>
              Some errors were found in the form. Please review and correct.
            </Text>
          )}

          {Object.keys(FIELD_CONFIG).map((field) => {
            const config = FIELD_CONFIG[field as keyof typeof FIELD_CONFIG];
            const hasError = errors[field as keyof typeof errors];

            return (
              <View key={field} style={styles.inputContainer}>
                <View style={styles.labelRow}>
                  <Text style={styles.label}>{config.label}</Text>
                  {config.required && (
                    <Text style={styles.requiredStar}>*</Text>
                  )}
                </View>

                <View style={styles.iconInputWrapper}>
                  <TextInput
                    style={[
                      styles.input,
                      (field === "dateOfBirth" || field === "address") &&
                        styles.inputWithIcon,
                      hasError && styles.inputError,
                    ]}
                    value={(formData as any)[field]}
                    multiline={field === "address"}
                    onChangeText={(text) => {
                      setFormData({ ...formData, [field]: text });

                      if (text.trim()) {
                        setErrors((prev) => ({ ...prev, [field]: false }));
                      }
                    }}
                  />

                  {field === "dateOfBirth" && (
                    <Calendar
                      size={20}
                      color="#2D3436"
                      style={styles.inputIcon}
                    />
                  )}

                  {field === "address" && (
                    <MapPin
                      size={20}
                      color="#2D3436"
                      style={[styles.inputIcon, { bottom: 25 }]}
                    />
                  )}
                </View>

                {hasError && (
                  <Text style={styles.fieldErrorText}>{config.errorText}</Text>
                )}
              </View>
            );
          })}
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: insets.bottom > 0 ? insets.bottom : 20 },
          ]}
        >
          {/* Анімована лінія бордера */}
          <Animated.View
            style={[styles.animatedBorder, { opacity: borderOpacity }]}
          />

          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>

          <View style={styles.poweredByContainer}>
            <Text style={styles.poweredByText}>POWERED BY</Text>
            <ShieldCheck size={14} color="#636E72" style={styles.poweredIcon} />
            <Text style={[styles.poweredByText, styles.poweredByBold]}>
              A U 1 0 T I X
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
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
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#091E42",
    textAlign: "center",
    marginBottom: 12,
    marginTop: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#505F79",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
  },
  mainErrorText: {
    color: "#E74C3C",
    fontWeight: "600",
    fontSize: 15,
    marginBottom: 25,
  },
  inputContainer: {
    marginBottom: 24,
  },
  labelRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: "#636E72",
  },
  requiredStar: {
    color: "#E74C3C",
    marginLeft: 2,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#DFE6E9",
    fontSize: 16,
    color: "#2D3436",
    paddingVertical: 8,
  },
  inputError: {
    borderBottomColor: "#E74C3C",
  },
  fieldErrorText: {
    color: "#E74C3C",
    fontSize: 12,
    marginTop: 6,
  },
  iconInputWrapper: {
    position: "relative",
    justifyContent: "center",
  },
  inputIcon: {
    position: "absolute",
    right: 0,
    bottom: 12,
  },
  inputWithIcon: {
    paddingRight: 35,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 20,
    backgroundColor: "#FFFFFF",
    position: "relative",
  },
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
  continueButton: {
    backgroundColor: "#5D9CEC",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 30,
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 40,
    shadowColor: "#5D9CEC",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  poweredByContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    opacity: 0.6,
  },
  poweredByText: {
    fontSize: 10,
    color: "#2D3436",
    letterSpacing: 1.5,
  },
  poweredByBold: {
    fontWeight: "bold",
    marginLeft: 4,
  },
  poweredIcon: {
    marginHorizontal: 4,
  },
});

export default KycFilledForm;
