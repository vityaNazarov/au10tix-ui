import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const userData = {
  name: "Alina Anchipolovsky",
  address: "Sokolov 29, Tel Aviv",
  issuedOn: "Feb 20, 2022",
  expiryOn: "Feb 20, 2027",
  gender: "Female",
  country: "Israel",
  photo: "https://i.pravatar.cc/300?img=32",
  idDocument: {
    front:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_x_qY8p0_p9D1_8Vq9vN8Nq8Nq8Nq8Nq8Nq8",
    back: "https://www.idsshow.com/wp-content/uploads/2018/11/Texas-DL-back.jpg", // Приклад зворотної сторони
  },
  riskRemarks: [
    { label: "Failed placeholder", status: "failed" },
    { label: "Conditional placeholder", status: "warning" },
  ],
  forgeryTests: {
    dataIntegrity: [
      { label: "Check Sum - Personal Number", passed: true },
      { label: "Validation - VIZ Date of Birth", passed: false },
      { label: "Data Comparison - Expiry Date", passed: true },
      { label: "Validation - VIZ Date of Expiry", passed: true },
      { label: "Validation - Photo", passed: true },
    ],
    qualityTests: [
      { label: "Blur Viz", passed: true },
      { label: "Entropy", passed: true },
      { label: "Dark", passed: false },
      { label: "Layout", passed: true },
    ],
  },
  metaData: {
    coordinates: "Lat: 41.6768, Lng: -86.2048",
    creationTime: "Sep 15, 2022 16:05:01",
    model: "Front Camera",
    software: "Au10tix WebSDK",
    mapImage:
      "https://maps.googleapis.com/maps/api/staticmap?center=41.6768,-86.2048&zoom=13&size=600x300&maptype=roadmap&markers=color:red%7C41.6768,-86.2048&key=YOUR_API_KEY",
  },
  ageVerification: {
    calculated: 33,
    estimated: 36,
  },
};

interface IDetailsRow {
  label: string;
  value: string;
}

interface ITestItem {
  label: string;
  passed: boolean;
}

const DetailsRow = ({ label, value }: IDetailsRow) => (
  <View style={styles.detailsRow}>
    <Text style={styles.detailsLabel}>{label}</Text>
    <Text style={styles.detailsValue}>{value}</Text>
  </View>
);

const TestItem = ({ label, passed }: ITestItem) => (
  <View style={styles.testItem}>
    <Ionicons
      name={passed ? "checkmark-circle" : "close-circle"}
      size={18}
      color={passed ? "#4CAF50" : "#F44336"}
    />
    <Text style={styles.testLabel}>{label}</Text>
  </View>
);

const ResultsDetails = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Section: ID Verification */}
        <View style={styles.sectionHeader}>
          <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />
          <Text style={styles.sectionTitle}>ID Verification</Text>
        </View>

        <View style={styles.contentPadding}>
          <Text style={styles.subHeading}>Front</Text>
          <Image
            source={{ uri: userData.idDocument.front }}
            style={styles.docImage}
          />

          <Text style={styles.subHeading}>Back</Text>
          <Image
            source={{ uri: userData.idDocument.back }}
            style={styles.docImage}
          />

          {/* Risk Remarks */}
          <Text style={styles.groupTitle}>Risk Remarks</Text>
          {userData.riskRemarks.map((item, index) => (
            <View key={index} style={styles.remarkRow}>
              <Ionicons
                name={
                  item.status === "failed" ? "close-circle" : "alert-circle"
                }
                size={16}
                color={item.status === "failed" ? "#F44336" : "#FFA000"}
              />
              <Text style={styles.remarkText}>{item.label}</Text>
            </View>
          ))}

          {/* Extracted Data */}
          <Text style={styles.groupTitle}>Extracted Data</Text>
          <DetailsRow label="Name" value={userData.name} />
          <DetailsRow label="Address" value={userData.address} />
          <DetailsRow label="Issued on" value={userData.issuedOn} />
          <DetailsRow label="Expiry on" value={userData.expiryOn} />
          <DetailsRow label="Gender" value={userData.gender} />
          <DetailsRow label="Country" value={userData.country} />

          {/* Forgery Tests */}
          <Text style={styles.groupTitle}>Forgery Tests</Text>
          <Text style={styles.subHeadingSmall}>Data Integrity</Text>
          {userData.forgeryTests.dataIntegrity.map((test, i) => (
            <TestItem key={i} label={test.label} passed={test.passed} />
          ))}

          <Text style={styles.subHeadingSmall}>Quality Tests</Text>
          {userData.forgeryTests.qualityTests.map((test, i) => (
            <TestItem key={i} label={test.label} passed={test.passed} />
          ))}

          {/* Meta Data */}
          <Text style={styles.groupTitle}>Meta Data</Text>
          <Image
            source={{ uri: userData.metaData.mapImage }}
            style={styles.mapImage}
          />
          <DetailsRow
            label="Coordinates"
            value={userData.metaData.coordinates}
          />
          <DetailsRow
            label="Image Creation Time"
            value={userData.metaData.creationTime}
          />
          <DetailsRow label="Camera Model" value={userData.metaData.model} />
          <DetailsRow
            label="Software Used"
            value={userData.metaData.software}
          />

          {/* Age Verification Section */}
          <View style={styles.sectionHeaderInner}>
            <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />
            <Text style={styles.sectionTitle}>Age Verification</Text>
          </View>

          <View style={styles.ageComparison}>
            <View>
              <Text style={styles.subHeadingSmall}>Selfie</Text>
              <Image source={{ uri: userData.photo }} style={styles.ageThumb} />
            </View>
            <View style={{ marginLeft: 15 }}>
              <Text style={styles.subHeadingSmall}>ID Photo</Text>
              <Image source={{ uri: userData.photo }} style={styles.ageThumb} />
            </View>
          </View>

          <View style={styles.ageStats}>
            <Text style={styles.ageText}>
              Calculated Age -{" "}
              <Text style={styles.ageBold}>
                {userData.ageVerification.calculated}
              </Text>
            </Text>
            <Text style={styles.ageText}>
              Estimated Age -{" "}
              <Text style={styles.ageBold}>
                {userData.ageVerification.estimated}
              </Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  contentPadding: { paddingHorizontal: 20, paddingBottom: 40 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FD",
    padding: 15,
    marginTop: 10,
  },
  sectionHeaderInner: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A1A4B",
    marginLeft: 10,
  },
  subHeading: { fontSize: 14, color: "#666", marginTop: 15, marginBottom: 8 },
  subHeadingSmall: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1A1A4B",
    marginTop: 10,
    marginBottom: 5,
  },
  groupTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A4B",
    marginTop: 25,
    marginBottom: 10,
  },
  docImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    resizeMode: "cover",
    marginBottom: 10,
  },
  remarkRow: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  remarkText: { fontSize: 14, color: "#333", marginLeft: 8 },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F5",
  },
  detailsLabel: { fontSize: 14, color: "#666" },
  detailsValue: { fontSize: 14, color: "#1A1A4B", fontWeight: "500" },
  testItem: { flexDirection: "row", alignItems: "center", paddingVertical: 4 },
  testLabel: { fontSize: 14, color: "#333", marginLeft: 10 },
  mapImage: { width: "100%", height: 150, borderRadius: 10, marginBottom: 15 },
  ageComparison: { flexDirection: "row", marginTop: 10 },
  ageThumb: { width: 100, height: 100, borderRadius: 10 },
  ageStats: { marginTop: 15 },
  ageText: { fontSize: 15, color: "#1A1A4B", marginBottom: 5 },
  ageBold: { fontWeight: "800" },
});

export default ResultsDetails;
