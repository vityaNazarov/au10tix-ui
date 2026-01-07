import Footer from "@/components/footer/Footer";
import FooterAnimatedBorder from "@/components/footer/FooterAnimatedBorder";
import Header from "@/components/header/Header";
import AntDesign from "@expo/vector-icons/AntDesign";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ResultsPage = (
  {
    /*{ navigation }*/
  }
) => {
  const userData = {
    name: "Alina Anchipolovsky",
    photo: "https://i.pravatar.cc/300?img=32", // Тимчасове фото
    creationDate: "18 Aug 2022",
    requestId: "7HFJ-93JN-HJDB-92NN",
    status: "PASSED",
    age: 33,
    idDocument: {
      type: "Driver's Licence",
      issuer: "Texas",
      status: "Indecisive",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_x_qY8p0_p9D1_8Vq9vN8Nq8Nq8Nq8Nq8Nq8",
    },
  };

  const [scrollViewHeight, setScrollViewHeight] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);
  const borderOpacity = useRef(new Animated.Value(0)).current;
  const isAtBottomRef = useRef(false);
  const insets = useSafeAreaInsets();

  const handlePressDetails = () => {
    console.log("Перехід до детальної інформації про:", userData.name);
    // navigation.navigate('PersonDetails', { data: userData }); // Розкоментуйте, коли створите екран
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
      <Header>
        {/* Please fill the type of ID you are using and the country it was issued */}
      </Header>

      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onLayout={(e) => setScrollViewHeight(e.nativeEvent.layout.height)}
        onContentSizeChange={(_, height) => setContentHeight(height)}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Статус Бар */}
        <View style={styles.statusBanner}>
          <Text style={styles.statusText}>{userData.status}</Text>
        </View>

        {/* Профіль Користувача */}
        <View style={styles.profileSection}>
          <Image source={{ uri: userData.photo }} style={styles.profileImage} />
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{userData.name}</Text>
            <Text style={styles.infoLabel}>
              Creation Date: {userData.creationDate}
            </Text>
            <Text style={styles.infoLabel}>
              Request ID: {userData.requestId}
            </Text>
          </View>
        </View>

        {/* Секція ID Verification */}
        <Text style={styles.sectionTitle}>ID Verification</Text>
        <TouchableOpacity style={styles.card} onPress={handlePressDetails}>
          <View style={[styles.cardImageContainer, { borderColor: "#FFA500" }]}>
            <Image
              source={require("../assets/images/result-passport.jpg")}
              style={{ width: "100%", height: "100%", resizeMode: "cover" }}
            />
          </View>
          {/* <View style={styles.questionCircle}> */}
          <Image
            source={require("../assets/images/pass-question.png")}
            style={styles.questionCircle}
          />
          {/* </View> */}
          <View style={styles.arrowIcon}>
            <AntDesign name="right" size={19} color="black" />
          </View>
          <View style={styles.cardInfo}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{userData.idDocument.type}</Text>
              {/* <View style={styles.questionCircle}>
                <Text style={styles.questionText}>?</Text>
              </View> */}
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.subLabel}>Forgery Tests</Text>
              <Text style={[styles.statusValue, { color: "#FFA500" }]}>
                {userData.idDocument.status}
              </Text>
            </View>
          </View>
          {/* <Text style={styles.arrowIcon}>〉</Text> */}
        </TouchableOpacity>

        {/* Секція Age Verification */}
        <Text style={styles.sectionTitle}>Age Verification</Text>
        <TouchableOpacity style={styles.card} onPress={handlePressDetails}>
          <View style={[styles.cardImageContainer, { borderColor: "#00E676" }]}>
            <Image source={{ uri: userData.photo }} style={styles.ageImage} />
          </View>
          <Image
            source={require("../assets/images/pass-checked.png")}
            style={styles.checkCircle}
          />
          <View style={styles.arrowIcon}>
            <AntDesign name="right" size={19} color="black" />
          </View>
          <View style={styles.cardInfo}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Age</Text>
              {/* <View style={styles.checkCircle}>
                <Text style={styles.checkText}>✓</Text>
              </View> */}
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.subLabel}>Calculated Age</Text>
              <Text style={[styles.statusValue, { color: "#00E676" }]}>
                {userData.age}
              </Text>
            </View>
          </View>
          {/* <Text style={styles.arrowIcon}>〉</Text> */}
        </TouchableOpacity>

        {/*  */}
        {/*  */}
        {/*  */}
        {/* Секція Age Verification */}
        <Text style={styles.sectionTitle}>Age Verification</Text>
        <TouchableOpacity style={styles.card} onPress={handlePressDetails}>
          <View style={[styles.cardImageContainer, { borderColor: "#00E676" }]}>
            <Image source={{ uri: userData.photo }} style={styles.ageImage} />
          </View>
          <Image
            source={require("../assets/images/pass-checked.png")}
            style={styles.checkCircle}
          />
          <View style={styles.arrowIcon}>
            <AntDesign name="right" size={19} color="black" />
          </View>
          <View style={styles.cardInfo}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Age</Text>
              {/* <View style={styles.checkCircle}>
                <Text style={styles.checkText}>✓</Text>
              </View> */}
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.subLabel}>Calculated Age</Text>
              <Text style={[styles.statusValue, { color: "#00E676" }]}>
                {userData.age}
              </Text>
            </View>
          </View>
          {/* <Text style={styles.arrowIcon}>〉</Text> */}
        </TouchableOpacity>
        {/* Секція Age Verification */}
        <Text style={styles.sectionTitle}>Age Verification</Text>
        <TouchableOpacity style={styles.card} onPress={handlePressDetails}>
          <View style={[styles.cardImageContainer, { borderColor: "#00E676" }]}>
            <Image source={{ uri: userData.photo }} style={styles.ageImage} />
          </View>
          <Image
            source={require("../assets/images/pass-checked.png")}
            style={styles.checkCircle}
          />
          <View style={styles.arrowIcon}>
            <AntDesign name="right" size={19} color="black" />
          </View>
          <View style={styles.cardInfo}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Age</Text>
              {/* <View style={styles.checkCircle}>
                <Text style={styles.checkText}>✓</Text>
              </View> */}
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.subLabel}>Calculated Age</Text>
              <Text style={[styles.statusValue, { color: "#00E676" }]}>
                {userData.age}
              </Text>
            </View>
          </View>
          {/* <Text style={styles.arrowIcon}>〉</Text> */}
        </TouchableOpacity>
        {/* Секція Age Verification */}
        <Text style={styles.sectionTitle}>Age Verification</Text>
        <TouchableOpacity style={styles.card} onPress={handlePressDetails}>
          <View style={[styles.cardImageContainer, { borderColor: "#00E676" }]}>
            <Image source={{ uri: userData.photo }} style={styles.ageImage} />
          </View>
          <Image
            source={require("../assets/images/pass-checked.png")}
            style={styles.checkCircle}
          />
          <View style={styles.arrowIcon}>
            <AntDesign name="right" size={19} color="black" />
          </View>
          <View style={styles.cardInfo}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Age</Text>
              {/* <View style={styles.checkCircle}>
                <Text style={styles.checkText}>✓</Text>
              </View> */}
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.subLabel}>Calculated Age</Text>
              <Text style={[styles.statusValue, { color: "#00E676" }]}>
                {userData.age}
              </Text>
            </View>
          </View>
          {/* <Text style={styles.arrowIcon}>〉</Text> */}
        </TouchableOpacity>
        {/* Секція Age Verification */}
        <Text style={styles.sectionTitle}>Age Verification</Text>
        <TouchableOpacity style={styles.card} onPress={handlePressDetails}>
          <View style={[styles.cardImageContainer, { borderColor: "#00E676" }]}>
            <Image source={{ uri: userData.photo }} style={styles.ageImage} />
          </View>
          <Image
            source={require("../assets/images/pass-checked.png")}
            style={styles.checkCircle}
          />
          <View style={styles.arrowIcon}>
            <AntDesign name="right" size={19} color="black" />
          </View>
          <View style={styles.cardInfo}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Age</Text>
              {/* <View style={styles.checkCircle}>
                <Text style={styles.checkText}>✓</Text>
              </View> */}
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.subLabel}>Calculated Age</Text>
              <Text style={[styles.statusValue, { color: "#00E676" }]}>
                {userData.age}
              </Text>
            </View>
          </View>
          {/* <Text style={styles.arrowIcon}>〉</Text> */}
        </TouchableOpacity>
        {/* Секція Age Verification */}
        <Text style={styles.sectionTitle}>Age Verification</Text>
        <TouchableOpacity style={styles.card} onPress={handlePressDetails}>
          <View style={[styles.cardImageContainer, { borderColor: "#00E676" }]}>
            <Image source={{ uri: userData.photo }} style={styles.ageImage} />
          </View>
          <Image
            source={require("../assets/images/pass-checked.png")}
            style={styles.checkCircle}
          />
          <View style={styles.arrowIcon}>
            <AntDesign name="right" size={19} color="black" />
          </View>
          <View style={styles.cardInfo}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Age</Text>
              {/* <View style={styles.checkCircle}>
                <Text style={styles.checkText}>✓</Text>
              </View> */}
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.subLabel}>Calculated Age</Text>
              <Text style={[styles.statusValue, { color: "#00E676" }]}>
                {userData.age}
              </Text>
            </View>
          </View>
          {/* <Text style={styles.arrowIcon}>〉</Text> */}
        </TouchableOpacity>
      </ScrollView>
      {/* <View style={styles.content}>FORM CONTENT CAN BE ADDED HERE</View> */}

      <Footer
      // handleButton={() =>
      //   Alert.alert("Success", "Form submitted successfully!")
      // }
      // title="Continue"
      // disabled={!selectedID || !selectedCountry}
      >
        <FooterAnimatedBorder borderOpacity={borderOpacity} />
      </Footer>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  scrollContent: {
    // paddingHorizontal: 22,
  },

  // scrollContent: { paddingBottom: 100 },
  statusBanner: {
    backgroundColor: "#42CF8B",
    paddingVertical: 6,
    paddingHorizontal: 20,
  },
  statusText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
    paddingLeft: 105,
  },
  profileSection: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#fff",
    paddingLeft: 110,
    // alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  profileImage: {
    position: "absolute",
    top: -23,
    left: 20,
    width: 95,
    height: 95,
    borderRadius: 12,
    backgroundColor: "#ddd",
    borderWidth: 1,
    borderColor: "#ff0000ff",
  },
  profileInfo: {
    marginLeft: 15,
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "##ACB5BD",
    marginBottom: 4,
  },
  infoLabel: {
    // fontSize: 12,
    color: "#A0A0C0",
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "400",
    color: "#1A1A4B",
    marginHorizontal: 20,
    // marginTop: 0,
    marginBottom: 10,
  },
  card: {
    position: "relative",
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 12,
    padding: 10,
    // alignItems: "center",
    // Тінь для iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    boxShadow: "0px 2px 2px rgba(0, 0, 0, 0.1)",
    // Тінь для Android
    elevation: 3,
    borderWidth: 1,
    borderColor: "#F0F0F5",
  },
  cardImageContainer: {
    width: 119,
    height: 77,
    paddingHorizontal: 5,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: "dashed",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  // docImage: {
  //   width: "100%",
  //   height: "100%",
  //   resizeMode: "cover",
  // },
  ageImage: {
    width: 48,
    height: 59,
    // borderRadius: 4,
  },
  cardInfo: {
    flex: 1,
    marginLeft: 15,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    // justifyContent: "space-between",
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    color: "#181244",
    fontWeight: "400",
  },
  cardFooter: {
    flexDirection: "row",
    // justifyContent: "space-between",
    alignItems: "center",
  },
  subLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "300",
  },
  statusValue: {
    fontSize: 15,
    fontWeight: "400",
    marginLeft: 30,
  },
  questionCircle: {
    position: "absolute",
    right: -2,
    top: -2,
    width: 29,
    height: 29,
    // borderRadius: 20,
    // borderWidth: 2,
    // borderColor: "#FF9F47",
    // alignItems: "center",
    // justifyContent: "center",
  },
  // questionText: {
  //   color: "#FF9F47",
  //   fontSize: 12,
  //   fontWeight: "bold",
  // },
  checkCircle: {
    position: "absolute",
    right: -2,
    top: -2,
    width: 29,
    height: 29,
    // borderRadius: 20,
    // backgroundColor: "#00E676",
    // alignItems: "center",
    // justifyContent: "center",
  },
  // checkText: {
  //   color: "#fff",
  //   fontSize: 10,
  //   fontWeight: "bold",
  // },
  arrowIcon: {
    // fontSize: 18,
    position: "absolute",
    right: 4,
    bottom: 4,
    // top: "50%",
    // marginTop: -10,
    width: 21,
    height: 21,
    color: "#000000ff",
    // marginLeft: 10,
  },
  // header: {
  //   flexDirection: "row",
  //   justifyContent: "space-between",
  //   alignItems: "center",
  //   paddingHorizontal: 20,
  //   marginBottom: 10,
  // },
  // logoText: {
  //   color: "white",
  //   fontSize: 18,
  //   fontWeight: "500",
  //   borderRadius: 20,
  //   paddingVertical: 6,
  //   paddingHorizontal: 16,
  //   backgroundColor: "#b4b4b4",
  //   letterSpacing: 3.5,
  //   overflow: "hidden",
  // },
  // content: {
  //   flex: 1,
  //   paddingHorizontal: 22,
  //   justifyContent: "center",
  // },
  // title: {
  //   fontSize: 18,
  //   fontWeight: "600",
  //   color: "#181244",
  //   textAlign: "center",
  //   marginBottom: 6,
  // },
  // subtitle: {
  //   fontSize: 18,
  //   fontWeight: "300",
  //   color: "#181244",
  //   textAlign: "center",
  //   lineHeight: 28,
  //   marginBottom: 60,
  //   letterSpacing: 0.5,
  // },
  // form: {
  //   width: "100%",
  // },
  // selectorContainer: {
  //   marginBottom: 24,
  // },
  // label: {
  //   fontSize: 15,
  //   fontWeight: "400",
  //   color: "#181244",
  //   marginBottom: 10,
  //   letterSpacing: 0.5,
  // },
  // selectorField: {
  //   flexDirection: "row",
  //   justifyContent: "space-between",
  //   alignItems: "center",
  //   borderBottomWidth: 1,
  //   borderBottomColor: "#181244",
  //   paddingBottom: 8,
  // },
  // selectorValue: {
  //   fontSize: 15,
  //   fontWeight: "200",
  //   letterSpacing: 0.5,
  //   color: "#64707A",
  // },

  // MODAL STYLES
  // modalContainer: {
  //   flex: 1,
  //   backgroundColor: "#FFFFFF",
  // },
  // modalContent: {
  //   flex: 1,
  //   paddingHorizontal: 30,
  // },
  // modalTitle: {
  //   fontSize: 18,
  //   fontWeight: "700",
  //   color: "#181244",
  //   textAlign: "center",
  //   marginBottom: 8,
  // },
  // modalSubtitle: {
  //   fontSize: 14,
  //   color: "#64707A",
  //   textAlign: "center",
  //   marginBottom: 30,
  // },
  // listHeader: {
  //   flexDirection: "row",
  //   justifyContent: "space-between",
  //   alignItems: "center",
  //   marginBottom: 15,
  // },
  // listHeaderText: {
  //   fontSize: 14,
  //   fontWeight: "700",
  //   color: "#181244",
  // },
  // modalItem: {
  //   flexDirection: "row",
  //   justifyContent: "space-between",
  //   alignItems: "center",
  //   paddingVertical: 14,
  //   borderBottomWidth: 1,
  //   borderBottomColor: "#F1F5F9",
  // },
  // modalItemText: {
  //   fontSize: 16,
  //   color: "#64707A",
  // },
  // selectedText: {
  //   color: "#181244",
  //   fontWeight: "600",
  // },
  // footer: {
  //   alignItems: "center",
  //   marginTop: 20,
  //   marginBottom: 10,
  // },
  // continueButton: {
  //   backgroundColor: "#7EB1F3",
  //   paddingVertical: 16,
  //   paddingHorizontal: 30,
  //   borderRadius: 35,
  //   alignItems: "center",
  //   marginBottom: 20,
  // },
  // continueButtonText: {
  //   color: "#FFFFFF",
  //   fontSize: 18,
  //   fontWeight: "600",
  // },
  // poweredByContainer: {
  //   flexDirection: "row",
  //   alignItems: "center",
  // },
  // poweredByText: {
  //   fontSize: 10,
  //   color: "#A0AEC0",
  //   letterSpacing: 1,
  // },
  // poweredLogoPlaceholder: {
  //   marginLeft: 6,
  // },
  // poweredBrand: {
  //   fontSize: 10,
  //   fontWeight: "700",
  //   color: "#4A5568",
  //   letterSpacing: 2,
  // },
});

export default ResultsPage;
