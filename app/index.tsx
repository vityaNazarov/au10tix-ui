import { Link } from "expo-router"; // <-- Импортируем Link для навигации
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import ModalWindow from "../components/modal/ModalWindow";

const HomeBlocksScreen = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleModalAction = () => {
    setIsModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Выберите действие</Text>

      {/* 1. Блок для перехода на страницу ID Scan */}
      {/* asChild позволяет использовать стили дочернего элемента (TouchableOpacity) для Link */}
      <Link href="./welcomeScreens/idWelcome" asChild>
        <TouchableOpacity style={styles.block}>
          <Text style={styles.blockText}>Сканировать ID</Text>
        </TouchableOpacity>
      </Link>

      {/* 2. Блок для перехода на страницу Face Scan */}
      <Link href="./welcomeScreens/faceWelcome" asChild>
        <TouchableOpacity style={styles.block}>
          <Text style={styles.blockText}>Сканировать Лицо</Text>
        </TouchableOpacity>
      </Link>

      {/* 2. Блок для перехода на страницу Proof of Address */}
      <Link href="./welcomeScreens/addressWelcome" asChild>
        <TouchableOpacity style={styles.block}>
          <Text style={styles.blockText}>Подтвердить Адрес</Text>
        </TouchableOpacity>
      </Link>

      {/* 2. Блок для перехода на страницу Form */}
      <Link href="./kycFilledForm" asChild>
        <TouchableOpacity style={styles.block}>
          <Text style={styles.blockText}>Форма для заполнения ID</Text>
        </TouchableOpacity>
      </Link>

      {/* 2. Блок для перехода на страницу PersonalInformationForm */}
      <Link href="./personalInformationForm" asChild>
        <TouchableOpacity style={styles.block}>
          <Text style={styles.blockText}>Персональная форма</Text>
        </TouchableOpacity>
      </Link>

      {/* 2. Блок для перехода на страницу AboutYourId */}
      <Link href="./aboutYourId" asChild>
        <TouchableOpacity style={styles.block}>
          <Text style={styles.blockText}>Тип документа</Text>
        </TouchableOpacity>
      </Link>

      {/* 2. Блок для перехода на страницу ResultsPage */}
      <Link href="./resultsPage" asChild>
        <TouchableOpacity style={styles.block}>
          <Text style={styles.blockText}>Результаты</Text>
        </TouchableOpacity>
      </Link>

      {/* 2. Блок для перехода на страницу ResultsFullPage */}
      <Link href="./resultsFullPage" asChild>
        <TouchableOpacity style={styles.block}>
          <Text style={styles.blockText}>Результаты Full</Text>
        </TouchableOpacity>
      </Link>

      <View>
        <TouchableOpacity
          style={styles.block}
          onPress={() => setIsModalVisible(true)}
        >
          <Text style={styles.blockText}>Модалка</Text>
        </TouchableOpacity>

        <ModalWindow
          isVisible={isModalVisible}
          onClose={() => setIsModalVisible(false)} // Закриття по 'x'
          title="Access Permission"
          message="We need permission to access your photo gallery."
          buttonText="Allow"
          onButtonPress={handleModalAction}
          buttonColor="#63A8F9" // Приклад червоного кольору
          // imageSource={...} // Не забудьте додати сюди імпорт зображення
        />
      </View>
    </View>
  );
};

export default HomeBlocksScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1E1E1E", // Темный фон для контраста
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginBottom: 40,
  },
  block: {
    width: "90%",
    padding: 15,
    backgroundColor: "#5A5A5A", // Основной цвет блока
    borderRadius: 12,
    marginVertical: 10,
    alignItems: "center",
    shadowColor: "#000",
  },
  blockText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
