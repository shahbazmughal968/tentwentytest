"use client";

import { FormikHelpers } from "formik";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as Yup from "yup";

export type LoginValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export const loginSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  rememberMe: Yup.boolean(),
});

export const initialValues: LoginValues = {
  email: "",
  password: "",
  rememberMe: false,
};

export const useLogin = () => {
  const router = useRouter();
  const [error, setError] = useState<string>("");

  const handleSubmit = async (
    values: LoginValues,
    { setStatus }: FormikHelpers<LoginValues>,
  ) => {
    setError("");
    setStatus(undefined);

    const result = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });

    if (result?.ok) {
      router.push("/dashboard");
      return;
    }

    setError("Invalid email or password");
  };

  const clearError = () => {
    setError("");
  };

  return {
    handleSubmit,
    initialValues,
    loginSchema,
    error,
    clearError,
  };
};
