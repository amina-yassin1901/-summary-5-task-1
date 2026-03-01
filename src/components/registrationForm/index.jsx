import { useForm } from "react-hook-form";
import styles from "./styles.module.css";
import { useState } from "react";
import {
  usernameValidation,
  emailValidation,
  nameValidation,
  passwordValidation,
  ageValidation,
  phoneValidation,
} from "/src/validator/validator.js";
import axios from "axios";
const BASE_URL = "https://699eb30078dda56d396b07fe.mockapi.io/";
function RegistrationForm() {
  const [post, setPost] = useState([]);
  const [debounceTimer, setDebounceTimer] = useState(null);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isValid, isValidating },
  } = useForm({
    mode: "onBlur",
  });
  const passwordValue = watch("password");
  const onSubmit = async (data) => {
    try {
      const response = await axios.post(`${BASE_URL}posts`, data);
      setPost(response.data);
      reset();
      alert("Регистрация успешна!");
    } catch (error) {
      console.error(error);
    }
  };
  const checkUsernameExists = (value) => {
    return new Promise((resolve) => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }

      const timer = setTimeout(async () => {
        try {
          const response = await axios.get(`${BASE_URL}posts`);
          const users = response.data;

          const userExists = users.some((user) => user.username === value);

          if (userExists) {
            resolve("Этот логин уже занят");
            console.log("Этот логин уже занят");
          } else {
            resolve(true);
          }
        } catch (error) {
          resolve("Ошибка проверки логина");
          console.log(error);
        }
      }, 300);

      setDebounceTimer(timer);
    });
  };
  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <label className={styles.label}>
        Login
        <input
          className={styles.input}
          {...register("username", {
            ...usernameValidation,
            validate: checkUsernameExists,
          })}
          type="text"
        />
        {errors.username && (
          <p className={styles.error}>{errors.username.message}</p>
        )}
      </label>
      <label className={styles.label}>
        Email
        <input
          className={styles.input}
          {...register("email", emailValidation)}
          type="text"
        />
        {errors.email && <p className={styles.error}>{errors.email.message}</p>}
      </label>
      <label className={styles.label}>
        First Name
        <input
          className={styles.input}
          {...register("firstname", nameValidation)}
          type="text"
        />
        {errors.firstname && (
          <p className={styles.error}>{errors.firstname.message}</p>
        )}
      </label>
      <label className={styles.label}>
        Last Name
        <input
          className={styles.input}
          {...register("lastname", nameValidation)}
          type="text"
        />
        {errors.lastname && (
          <p className={styles.error}>{errors.lastname.message}</p>
        )}
      </label>
      <label className={styles.label}>
        Password
        <input
          className={styles.input}
          {...register("password", passwordValidation)}
          type="password"
        />
        {errors.password && (
          <p className={styles.error}>{errors.password.message}</p>
        )}
      </label>
      <label className={styles.label}>
        Confirm Password
        <input
          className={styles.input}
          {...register("confirmPassword", {
            required: "Confirm your password",
            validate: (value) =>
              value === passwordValue || "Passwords do not match",
          })}
          type="password"
        />
        {errors.confirmPassword && (
          <p className={styles.error}>{errors.confirmPassword.message}</p>
        )}
      </label>
      <label className={styles.label}>
        Age
        <input
          className={styles.input}
          {...register("age", ageValidation)}
          type="number"
        />
        {errors.age && <p className={styles.error}>{errors.age.message}</p>}
      </label>
      <label className={styles.label}>
        Phone Number
        <input
          className={styles.input}
          {...register("phone", phoneValidation)}
          type="text"
        />
        {errors.phone && <p className={styles.error}>{errors.phone.message}</p>}
      </label>
      <label className={styles.checkbox}>
        <input
          className={styles.input}
          {...register("privacy", {
            required: "You must agree to the rules",
          })}
          type="checkbox"
        />
        I agree to the rules
        {errors.privacy && (
          <p className={styles.error}>{errors.privacy.message}</p>
        )}
      </label>
      <button
        className={styles.button}
        type="submit"
        disabled={!isValid || isValidating}
      >
        Submit
      </button>
    </form>
  );
}
export default RegistrationForm;
