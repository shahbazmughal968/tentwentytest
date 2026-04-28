"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useLogin } from "@/sections/login-section/useLogin";
import { Toast } from "@/components/toast";

export const LoginSection = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { handleSubmit, initialValues, loginSchema, error, clearError } =
    useLogin();

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      {error ? <Toast message={error} onClose={clearError} /> : null}
      <div className="flex min-h-screen w-full">
        <section className="flex w-full items-center justify-center px-6 py-10 md:w-1/2 md:px-12">
          <div className="w-full max-w-[480px]">
            <h1 className="mb-8 text-3xl font-semibold text-[#1f1f1f]">
              Welcome back
            </h1>

            <Formik
              initialValues={initialValues}
              validationSchema={loginSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-[#222]"
                    >
                      Email
                    </label>
                    <Field
                      id="email"
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      className="h-12 w-full rounded-md border border-[#dcdcdc] bg-white px-4 text-sm text-[#222] outline-none transition focus:border-[#2558e8]"
                    />
                    <ErrorMessage
                      name="email"
                      component="p"
                      className="mt-1 text-xs font-medium text-red-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="password"
                      className="mb-2 block text-sm font-medium text-[#222]"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Field
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="**********"
                        className="h-12 w-full rounded-md border border-[#dcdcdc] bg-white px-4 pr-16 text-sm text-[#222] outline-none transition focus:border-[#2558e8]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-[#2558e8]"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                    <ErrorMessage
                      name="password"
                      component="p"
                      className="mt-1 text-xs font-medium text-red-600"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-sm text-[#757575]">
                    <Field
                      id="rememberMe"
                      name="rememberMe"
                      type="checkbox"
                      className="h-4 w-4 rounded border-[#dcdcdc] accent-[#2558e8]"
                    />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-12 w-full rounded-md bg-[#2558e8] text-sm font-medium text-white transition hover:bg-[#1f4ccc] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    Sign in
                  </button>

                </Form>
              )}
            </Formik>
          </div>
        </section>

        <section className="hidden w-1/2 bg-[#1C64F2] px-12 py-16 text-white md:flex md:items-center">
          <div className="mx-auto max-w-[430px]">
            <h2 className="mb-5 text-5xl font-semibold tracking-tight">
              ticktock
            </h2>
            <p className="text-lg leading-8 text-white/90">
              Introducing ticktock, our cutting-edge timesheet web application
              designed to revolutionize how you manage employee work hours. With
              ticktock, you can effortlessly track and monitor employee
              attendance and productivity from anywhere, anytime, using any
              internet-connected device.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};
