import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import { AntDesign, Entypo, Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const COUNTRY_TYPES = [
  "Israel",
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Netherlands",
  "Switzerland",
  "Sweden",
  "Norway",
  "Denmark",
  "Poland",
  "Ukraine",
  "Australia",
  "New Zealand",
  "Japan",
  "South Korea",
  "Singapore",
  "Brazil",
];
const ID_TYPES = [
  "ID Card",
  "Digital Identity",
  "Driving License",
  "Digital Driving License",
  "Employment Card",
  "Consular ID Card",
  "Passport",
  "Social Security Card",
  "Military ID Card",
  "Refugee Travel Doc",
  "Residence Permit",
  "Permanent Residence Card",
  "Temporary Residence Permit",
  "Student ID Card",
  "Work Permit",
  "Voter ID Card",
  "National Health Insurance Card",
  "Tax Identification Card",
  "Seafarer Identity Document",
  "Emergency Travel Document",
];

const AboutYourId = () => {
  const insets = useSafeAreaInsets();

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedID, setSelectedID] = useState("");
  const [modalMode, setModalMode] = useState<"country" | "id" | null>(null);

  const openModal = (mode: "country" | "id") => setModalMode(mode);
  const closeModal = () => setModalMode(null);

  const handleSelect = (item: string) => {
    if (modalMode === "country") {
      setSelectedCountry(item);
    } else {
      setSelectedID(item);
    }
    closeModal();
  };

  const renderItem = ({ item }: { item: string }) => {
    const isSelected =
      modalMode === "country" ? selectedCountry === item : selectedID === item;
    return (
      <TouchableOpacity
        style={styles.modalItem}
        onPress={() => handleSelect(item)}
      >
        <Text style={[styles.modalItemText, isSelected && styles.selectedText]}>
          {item}
        </Text>
        <Ionicons
          name="checkmark-circle"
          size={22}
          color={isSelected ? "#4CD964" : "#E2E8F0"}
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header title="About your ID...">
        Please fill the type of ID you are using and the country it was issued
      </Header>
      {/* <View style={styles.header}>
        <View style={{ width: 24 }} />
        <Text style={styles.logoText}>Logo</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <AntDesign name="close" size={20} color="#C0C0C0" />
        </TouchableOpacity>
      </View> */}

      <View style={styles.content}>
        {/* <Text style={styles.title}>About your ID...</Text>
        <Text style={styles.subtitle}>
          Please fill the type of ID you are using and the country it was issued
        </Text> */}

        <View style={styles.form}>
          {/* Issuing Country Selector */}
          <View style={styles.selectorContainer}>
            <Text style={styles.label}>Issuing Country</Text>
            <TouchableOpacity
              style={styles.selectorField}
              activeOpacity={0.7}
              onPress={() => openModal("country")}
            >
              <Text style={[styles.selectorValue, { color: "#181244" }]}>
                {selectedCountry || "Select Issuing Country"}
              </Text>
              <Entypo name="chevron-thin-right" size={16} color="#181244" />
            </TouchableOpacity>
          </View>

          {/* ID Type Selector */}
          <View style={styles.selectorContainer}>
            <Text style={styles.label}>ID Type</Text>
            <TouchableOpacity
              style={styles.selectorField}
              activeOpacity={0.7}
              onPress={() => openModal("id")}
            >
              <Text style={[styles.selectorValue, { color: "#181244" }]}>
                {selectedID || "Select ID Type"}
              </Text>
              <Entypo name="chevron-thin-right" size={16} color="#181244" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Modal
        visible={modalMode !== null}
        animationType="slide"
        presentationStyle="fullScreen"
      >
        <View style={[styles.modalContainer, { paddingTop: insets.top }]}>
          <View style={styles.header}>
            <TouchableOpacity onPress={closeModal}>
              <AntDesign
                name="arrow-left"
                size={20}
                color="#C0C0C0"
                style={{ marginTop: 20 }}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {modalMode === "country" ? "Select Country" : "Select ID Type"}
            </Text>
            <Text style={styles.modalSubtitle}>
              {modalMode === "country"
                ? "Choose the country that issued your document"
                : `Choose from the supported documents for ${
                    selectedCountry ? selectedCountry : "your country"
                  }`}
            </Text>

            <View style={styles.listHeader}>
              <Text style={styles.listHeaderText}>
                {modalMode === "country"
                  ? "All Countries"
                  : "Supported Document Type"}
              </Text>
              <Ionicons
                name={modalMode === "country" ? "earth" : "document"}
                size={20}
                color="#7EB1F3"
              />
            </View>

            <FlatList
              data={modalMode === "country" ? COUNTRY_TYPES : ID_TYPES}
              keyExtractor={(item) => item}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 40 }}
            />
          </View>

          <View style={styles.footer}>
            {/* <TouchableOpacity
              style={styles.continueButton}
              onPress={closeModal}
            >
              <Text style={styles.continueButtonText}>Cancel</Text>
            </TouchableOpacity> */}
          </View>
        </View>
      </Modal>

      {/* <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            (!selectedID || !selectedCountry) && { backgroundColor: "#E2E8F0" },
          ]}
          disabled={!selectedID || !selectedCountry}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>

        <View style={styles.poweredByContainer}>
          <Text style={styles.poweredByText}>POWERED BY</Text>
          <View style={styles.poweredLogoPlaceholder}>
            <Text style={styles.poweredBrand}>A U 1 0 T I X</Text>
          </View>
        </View>
      </View> */}
      <Footer
        handleButton={() =>
          Alert.alert("Success", "Form submitted successfully!")
        }
        title="Save"
        disabled={!selectedID || !selectedCountry}
      >
        {/* <FooterAnimatedBorder borderOpacity={borderOpacity} /> */}
      </Footer>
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
    marginBottom: 10,
  },
  logoText: {
    color: "white",
    fontSize: 18,
    fontWeight: "500",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: "#b4b4b4",
    letterSpacing: 3.5,
    overflow: "hidden",
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 26,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#181244",
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "300",
    color: "#181244",
    textAlign: "center",
    lineHeight: 28,
    marginBottom: 60,
    letterSpacing: 0.5,
  },
  form: {
    width: "100%",
  },
  selectorContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#181244",
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  selectorField: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#181244",
    paddingBottom: 8,
  },
  selectorValue: {
    fontSize: 16,
    fontWeight: "300",
    letterSpacing: 0.5,
    color: "#64707A",
  },

  // MODAL STYLES
  modalContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 30,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#181244",
    textAlign: "center",
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: "#64707A",
    textAlign: "center",
    marginBottom: 30,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  listHeaderText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#181244",
  },
  modalItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  modalItemText: {
    fontSize: 16,
    color: "#64707A",
  },
  selectedText: {
    color: "#181244",
    fontWeight: "600",
  },
  footer: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 10,
  },
  continueButton: {
    backgroundColor: "#7EB1F3",
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 35,
    alignItems: "center",
    marginBottom: 20,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  poweredByContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  poweredByText: {
    fontSize: 10,
    color: "#A0AEC0",
    letterSpacing: 1,
  },
  poweredLogoPlaceholder: {
    marginLeft: 6,
  },
  poweredBrand: {
    fontSize: 10,
    fontWeight: "700",
    color: "#4A5568",
    letterSpacing: 2,
  },
});

export default AboutYourId;
