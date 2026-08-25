import React from "react";

import { Link, useNavigate } from "react-router-dom";

import { useDispatch } from "react-redux";

import { useForm } from "react-hook-form";

import toast from "react-hot-toast";

import { useRegisterMutation } from "../features/auth/authApi";

import { setCredentials } from "../features/auth/authSlice";

import Input from "../components/ui/Input";

import Button from "../components/ui/Button";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [registerUser, { isLoading }] =
    useRegisterMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (values) => {
    try {
      const res = await registerUser(values).unwrap();

      dispatch(
        setCredentials({
          user: res.user,
          token: res.token,
        })
      );

      toast.success(
        "Account created — welcome aboard!"
      );

      navigate("/");
    } catch (err) {
      console.error("Register error:", err);

      toast.error(
        err?.data?.message ||
          "Could not create account"
      );
    }
  };

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-12">

      {/* ================= HEADER ================= */}

      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-coral">
          Join us
        </span>

        <h1 className="mt-1 font-display text-3xl font-semibold text-ocean">
          Create your account
        </h1>

        <p className="mt-1 text-ink-light">
          Start planning your next trip.
        </p>
      </div>

      {/* ================= FORM ================= */}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 flex flex-col gap-5"
      >

        {/* NAME */}

        <Input
          id="name"
          type="text"
          label="Full name"
          placeholder="Enter your full name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message:
                "Name must be at least 2 characters",
            },
            maxLength: {
              value: 50,
              message:
                "Name cannot exceed 50 characters",
            },
          })}
        />

        {/* EMAIL */}

        <Input
          id="email"
          type="email"
          label="Email"
          placeholder="Enter your email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value:
                /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message:
                "Please enter a valid email",
            },
          })}
        />

        {/* PHONE */}

        <Input
          id="phone"
          type="tel"
          label="Phone number"
          placeholder="Enter your phone number"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone", {
            required: "Phone number is required",
            pattern: {
              value: /^[0-9+\-\s()]{7,20}$/,
              message:
                "Please enter a valid phone number",
            },
          })}
        />

        {/* PASSWORD */}

        <Input
          id="password"
          type="password"
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message:
                "Password must be at least 6 characters",
            },
          })}
        />

        {/* CONFIRM PASSWORD */}

        <Input
          id="confirmPassword"
          type="password"
          label="Confirm password"
          placeholder="Confirm your password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword", {
            required:
              "Please confirm your password",

            validate: (value) =>
              value === password ||
              "Passwords do not match",
          })}
        />

        {/* SUBMIT */}

        <Button
          type="submit"
          loading={isLoading}
          disabled={isLoading}
          className="mt-2 w-full"
        >
          {isLoading
            ? "Creating account..."
            : "Create account"}
        </Button>
      </form>

      {/* ================= LOGIN LINK ================= */}

      <p className="mt-6 text-center text-sm text-ink-light">
        Already have an account?{" "}

        <Link
          to="/login"
          className="font-semibold text-coral hover:underline"
        >
          Log in
        </Link>
      </p>
    </section>
  );
}