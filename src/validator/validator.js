export const usernameValidation = {
  required: "Username обязателен",
  minLength: {
    value: 4,
    message: "Минимум 4 символа",
  },
  maxLength: {
    value: 20,
    message: "Максимум 20 символов",
  },
  pattern: {
    value: /^[A-Za-z0-9_]+$/,
    message: "Только латиница, цифры и нижнее подчеркивание",
  },
};
export const emailValidation = {
  required: "Email обязателен",
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Некорректный email",
  },
};
export const nameValidation = {
  required: "Поле обязательно",
  minLength: {
    value: 2,
    message: "Минимум 2 символа",
  },
  pattern: {
    value: /^[A-Za-z]+$/,
    message: "Только латиница",
  },
};
export const passwordValidation = {
  required: "Password обязателен",
  minLength: {
    value: 6,
    message: "Минимум 6 символа",
  },
  pattern: {
    value: /^(?=.*[A-Z])(?=.*\d).+$/,
    message:
      "Пароль должен содержать хотя бы одну заглавную букву и одну цифру",
  },
};
export const ageValidation = {
  required: "Возраст обязателен",
  valueAsNumber: true,
  min: {
    value: 18,
    message: "Возраст должен быть не меньше 18",
  },
  max: {
    value: 100,
    message: "Возраст должен быть не больше 100",
  },
};
export const phoneValidation = {
  required: "Телефон обязателен",
  pattern: {
    value: /^\+65\d{6}\s\d{2}-\d{2}$/,
    message: "Формат должен быть: +65XXXXXX XX-XX (10 цифр после кода)",
  },
};
