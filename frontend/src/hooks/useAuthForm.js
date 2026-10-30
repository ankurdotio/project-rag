import { useState } from "react";
import { toApiError } from "../api/client";
import { useAuthActions } from "./useAuth";

function validateAuth(values, registration) {
  const errors = {};
  if (registration && (values.name.trim().length < 2 || values.name.trim().length > 50)) {
    errors.name = "Enter a name between 2 and 50 characters.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.password) errors.password = "Enter your password.";
  else if (registration && (
    values.password.length < 8 || !/[A-Za-z]/.test(values.password) || !/\d/.test(values.password)
  )) errors.password = "Use at least 8 characters, including a letter and a number.";
  return errors;
}

export function useAuthForm(registration) {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);
  const { submit, pending } = useAuthActions();

  function change(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setError(null);
  }

  async function onSubmit(event) {
    event.preventDefault();
    const validation = validateAuth(values, registration);
    setErrors(validation);
    setError(null);
    if (Object.keys(validation).length) return;
    try {
      await submit(
        { ...values, name: values.name.trim(), email: values.email.trim() },
        registration ? "register" : "login",
      );
    } catch (failure) {
      const apiError = toApiError(failure);
      setError(apiError.message);
      const fieldErrors = {};
      for (const field of apiError.fields) {
        if (field.field === "name" || field.field === "email" || field.field === "password") {
          fieldErrors[field.field] = field.message;
        }
      }
      setErrors(fieldErrors);
    }
  }
  return { values, errors, error, change, onSubmit, pending };
}
