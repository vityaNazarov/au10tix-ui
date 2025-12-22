import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

// --- Константы для позиционирования и размеров ---
export const FRAME_WIDTH = width * 0.94;
export const FRAME_HEIGHT = FRAME_WIDTH * 0.76;
export const FRAME_CORNER_RADIUS = 20;

// Вертикальное смещение (ваше значение -204)
export const VERTICAL_OFFSET = -204;

// Рассчитанные координаты левого верхнего угла выреза
export const X_START = (width - FRAME_WIDTH) / 2;
export const Y_START = (height - FRAME_HEIGHT) / 2 + VERTICAL_OFFSET;

// --- Константы для углов (для декоративной рамки) ---
export const CORNER_SIZE = 30;
export const CORNER_THICKNESS = 4;
export const CORNER_RADIUS = 8;

// --- НОВЫЕ КОНСТАНТЫ для ОВАЛЬНОГО ВЫРЕЗА (Лица) ---

// Размеры овала (радиусы)
export const FACE_OVAL_RADIUS_X = width * 0.4; // Горизонтальный радиус
export const FACE_OVAL_RADIUS_Y = height * 0.22; // Вертикальный радиус (выше, чем X, для вытянутого лица)

// Центр овала (опустим его немного ниже центра экрана)
export const FACE_OVAL_CENTER_X = width / 2;
export const FACE_OVAL_CENTER_Y = height / 2 + VERTICAL_OFFSET;

// Толщина бордера вокруг овала
export const OVAL_BORDER_WIDTH = 3;

// --- НОВЫЕ КОНСТАНТЫ для PROOF OF ADDRESS (Адреса) ---

export const FRAME_ADDRESS_WIDTH = width * 0.94;
export const FRAME_ADDRESS_HEIGHT = FRAME_WIDTH * 1.12;
