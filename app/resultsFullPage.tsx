import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

const userData = {
  name: "Alina Anchipolovsky",
  address: "Sokolov 29, Tel Aviv",
  issuedOn: "Feb 20, 2022",
  expiryOn: "Feb 20, 2027",
  gender: "Female",
  country: "Israel",
  photo: require("../assets/images/full-inf-face.png"),
  idDocument: {
    front: require("../assets/images/full-inf-front.png"),
    back: require("../assets/images/full-inf-back.png"),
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
    coordinates: "Lat: 40.7128,\nLng: -74.0060",
    creationTime: "Sep 15, 2022\n16:05:01",
    model: "Front Camera",
    software: "Au10tix WebSDK",
    mapImage:
      "https://maps.wikimedia.org/img/osm-intl,13,40.7128,-74.0060,600x300.png",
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
  const insets = useSafeAreaInsets();
  const headerHeight = insets.top + 12 + 12 + 40; // paddingTop + paddingBottom + button height

  return (
    <View style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        style={styles.scrollView}
        contentContainerStyle={{ paddingTop: headerHeight }}
      >
        {/* Section: ID Verification */}
        <View style={styles.sectionHeader}>
          <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />
          <Text style={styles.sectionTitle}>ID Verification</Text>
        </View>

        <View style={styles.contentPadding}>
          <Text style={styles.subHeading}>Front</Text>
          <Image
            source={require("../assets/images/full-inf-front.png")}
            style={styles.docImage}
          />

          <Text style={styles.subHeading}>Back</Text>
          <Image
            source={require("../assets/images/full-inf-back.png")}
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
          <View style={styles.mapContainer}>
            <WebView
              source={{
                html: `
                  <!DOCTYPE html>
                  <html>
                    <head>
                      <meta name="viewport" content="width=device-width, initial-scale=1.0">
                      <style>
                        body { margin: 0; padding: 0; }
                        iframe { width: 100%; height: 100%; border: 0; }
                      </style>
                    </head>
                    <body>
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2487.5133321076223!2d-0.7919349228098962!3d51.4303659717959!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876873285bce561%3A0x3fa3eb0da9cd7a3e!2sDavid%20Cliff%20Estate%20Agents%20Binfield!5e0!4v1768835303824!5m2!1sru!2sua" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>                    </body>
                  </html>
                `,
              }}
              style={styles.mapImage}
              scrollEnabled={false}
            />
          </View>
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
              <Image source={userData.photo} style={styles.ageThumb} />
            </View>
            <View style={{ marginLeft: 15 }}>
              <Text style={styles.subHeadingSmall}>ID Photo</Text>
              <Image source={userData.idDocument.front} style={styles.ageThumbId} />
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
      
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons onPress={() => router.back()} name="arrow-back" size={24} color="#1A1A4B" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerCloseButton}>
            <Ionicons name="close" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Results Details</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="download-outline" size={24} color="#1A1A4B" />
          </TouchableOpacity>
        </View>
      </View>
    </View>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    backgroundColor: "#FFF",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    // flex: 1,
  },
  headerRight: {
    flex: 1,
    alignItems: "flex-end",
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCloseButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F44336",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1A1A4B",
    // textAlign: "center",
  },
  contentPadding: {
    paddingHorizontal: 20,
    paddingBottom: 40
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    // backgroundColor: "#F8F9FD",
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
    width: 261,
    height: 164,
    borderRadius: 12,
    resizeMode: "cover",
    marginBottom: 10,
  },
  remarkRow: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  remarkText: { fontSize: 14, color: "#333", marginLeft: 8 },
  detailsRow: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F5",
    flexWrap: "wrap",
  },
  detailsLabel: { 
    fontSize: 14, 
    color: "#666",
    width: 120,
    textAlign: "left",
    marginRight: 80,
    flexShrink: 0,
  },
  detailsValue: { 
    fontSize: 14, 
    color: "#1A1A4B", 
    fontWeight: "500",
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    textAlign: "left",
  },
  testItem: { flexDirection: "row", alignItems: "center", paddingVertical: 4 },
  testLabel: { fontSize: 14, color: "#333", marginLeft: 10 },
  mapContainer: {
    width: 261,
    height: 164,
    borderRadius: 10,
    marginBottom: 15,
    overflow: "hidden",
  },
  mapImage: { width: "100%", height: 150 },
  ageComparison: { flexDirection: "row", marginTop: 10 },
  ageThumb: { width: 82, height: 107, borderRadius: 9 },
  ageThumbId: { width: 170, height: 107, borderRadius: 9 },
  ageStats: { marginTop: 15 },
  ageText: { fontSize: 15, color: "#1A1A4B", marginBottom: 5 },
  ageBold: { fontWeight: "800" },
});

export default ResultsDetails;
