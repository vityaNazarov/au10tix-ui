import React from "react";
import {
  Dimensions,
  Image,
  ImageSourcePropType,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Визначаємо інтерфейс для властивостей (Props) компонента
interface CustomModalProps {
  // Чи відкрите модальне вікно
  isVisible: boolean;
  // Функція, що викликається при закритті (наприклад, натисканням на 'x')
  onClose: () => void;

  // Властивості контенту
  title: string;
  message: string;

  // Властивості кнопки
  buttonText: string;
  onButtonPress: () => void;
  buttonColor?: string; // Необов'язковий колір фону кнопки (за замовчуванням синій)

  // Властивості для іконки/зображення (використовуємо стандартний тип для джерела зображення)
  imageSource?: ImageSourcePropType;
}

// Константа для розмірів екрану
const { width, height } = Dimensions.get("window");

const CustomModal: React.FC<CustomModalProps> = ({
  isVisible,
  onClose,
  title,
  message,
  buttonText,
  onButtonPress,
  buttonColor = "#63A8F9", // Колір за замовчуванням
  imageSource,
}) => {
  return (
    <Modal
      animationType="fade" // Плавна анімація появи/зникнення
      transparent={true} // Дозволяє бачити фон за модальним вікном
      visible={isVisible}
      onRequestClose={onClose} // Для Android - обробка натискання кнопки "Назад"
    >
      {/* Затемнений фон (Оверлей) */}
      <View style={styles.overlay}>
        {/* Вміст модального вікна */}
        <View style={styles.modalView}>
          {/* Кнопка закриття 'x' */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>×</Text>
          </TouchableOpacity>

          {/* Іконка/Зображення */}
          {imageSource && (
            <Image
              source={imageSource}
              style={styles.modalImage}
              resizeMode="contain"
            />
          )}

          {/* Заголовок */}
          <View style={styles.viewTitleText}>
            <Text style={styles.titleText}>{title}</Text>
          </View>

          {/* Основне повідомлення */}
          <Text style={styles.messageText}>{message}</Text>

          {/* Кнопка дії */}
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: buttonColor }]}
            onPress={onButtonPress}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  // Стиль для затемненого оверлею, який займає весь екран
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Напівпрозорий чорний колір (темний фон)
  },
  // Стиль для самого вікна
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 6,
    paddingVertical: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: width * 0.85, // Ширина 85% від ширини екрану
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 15,
    padding: 5,
    zIndex: 10,
  },
  closeButtonText: {
    fontSize: 24,
    color: "#666",
  },
  modalImage: {
    width: 60,
    height: 60,
    marginBottom: 15,
    tintColor: "#63A8F9", // Можна налаштувати колір іконки, якщо це SVG або шаблонний PNG
  },
  viewTitleText: {
    width: "100%",
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#DDE2E5",
  },
  titleText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#333",
  },
  messageText: {
    paddingTop: 20,
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    color: "#555",
    lineHeight: 22,
  },
  actionButton: {
    borderRadius: 27,
    paddingVertical: 12,
    paddingHorizontal: 30,
    minWidth: 150,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default CustomModal;
