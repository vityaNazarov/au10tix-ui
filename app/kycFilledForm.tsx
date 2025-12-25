import Footer from "@/components/footer/Footer";
import FooterAnimatedBorder from "@/components/footer/FooterAnimatedBorder";
import Header from "@/components/header/Header";
import { Calendar, MapPin } from "lucide-react-native";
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

  const [formData, setFormData] = useState({
    firstName: "ALYSSA KENDRA",
    lastName: "ZUMWALT",
    dateOfBirth: "APR 09, 1994",
    address: "1 DRIVE 76102-4562 FORT WORTH UKRAINE KYIV",
    "e-mail": "AUG@QWE.COMs",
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
      <Header title="Check & fill your data">
        Please make sure the data we collected from your document matches.
      </Header>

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
                      setFormData({ ...formData, [field]: text.toUpperCase() });

                      if (text.toUpperCase().trim()) {
                        setErrors((prev) => ({ ...prev, [field]: false }));
                      }
                    }}
                  />

                  {field === "dateOfBirth" && (
                    <Calendar size={20} style={styles.inputIcon} />
                  )}

                  {field === "address" && (
                    <MapPin size={20} style={styles.inputIcon} />
                  )}
                </View>

                {hasError && (
                  <Text style={styles.fieldErrorText}>{config.errorText}</Text>
                )}
              </View>
            );
          })}
        </ScrollView>

        <Footer handleButton={handleContinue} title="Continue">
          <FooterAnimatedBorder borderOpacity={borderOpacity} />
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

  scrollContent: {
    paddingHorizontal: 24,
  },

  mainErrorText: {
    color: "#F95D5C",
    fontWeight: "600",
    fontSize: 15,
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 24,
  },
  labelRow: {
    flexDirection: "row",
  },
  label: {
    fontSize: 15,
    fontWeight: "300",
    letterSpacing: 0.35,
    color: "#181244",
  },
  requiredStar: {
    color: "#F95D5C",
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#ACB5BD",
    fontSize: 16,
    fontWeight: "300",
    color: "#181244",
    paddingVertical: 8,
  },
  inputError: {
    borderBottomColor: "#F95D5C",
  },
  fieldErrorText: {
    color: "#F95D5C",
    fontSize: 13,
    fontWeight: "300",
    letterSpacing: 0.35,
  },
  iconInputWrapper: {
    position: "relative",
    justifyContent: "center",
  },
  inputIcon: {
    position: "absolute",
    right: 0,
    color: "#181244",
  },
  inputWithIcon: {
    paddingRight: 35,
  },
});

export default KycFilledForm;
