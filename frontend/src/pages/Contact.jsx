import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Mail, Phone, MapPin } from "lucide-react";

import { useSendContactMessageMutation } from "../features/contact/contactApi";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function Contact() {
  const [sendMessage, { isLoading }] =
    useSendContactMessageMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
  });

  const onSubmit = async (values) => {
    try {
      const response = await sendMessage(values).unwrap();

      toast.success(
        response?.message ||
          "Message sent successfully!"
      );

      reset();
    } catch (err) {
      console.error("Contact form error:", err);

      toast.error(
        err?.data?.message ||
          "Could not send message. Please try again."
      );
    }
  };

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-2 lg:px-8">

      {/* ================= LEFT ================= */}

      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-coral">
          Get in touch
        </span>

        <h1 className="mt-1 font-display text-3xl font-semibold text-ocean">
          We'd love to help
        </h1>

        <p className="mt-3 text-ink-light">
          Questions about a booking, a package, or
          planning something custom? Send us a note.
        </p>

        <div className="mt-8 space-y-4 text-sm">

          <p className="flex items-center gap-3 text-ink-light">
            <Mail className="h-5 w-5 text-coral" />
            travelmatt@gmail.com
          </p>

          <p className="flex items-center gap-3 text-ink-light">
            <Phone className="h-5 w-5 text-coral" />
            +91 8959008733
          </p>

          <p className="flex items-center gap-3 text-ink-light">
            <MapPin className="h-5 w-5 text-coral" />
            Indore, Madhya Pradesh, India
          </p>

        </div>
      </div>

      {/* ================= FORM ================= */}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-5 rounded-ticket bg-white p-6 shadow-ticket"
      >

        {/* NAME */}

        <Input
          id="name"
          label="Name"
          type="text"
          placeholder="Enter your name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name", {
            required: "Name is required.",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters.",
            },
            maxLength: {
              value: 50,
              message: "Name cannot exceed 50 characters.",
            },
          })}
        />

        {/* EMAIL */}

        <Input
          id="email"
          label="Email"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required.",
            pattern: {
              value:
                /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Please enter a valid email.",
            },
          })}
        />

        {/* PHONE */}

        <Input
          id="phone"
          label="Phone"
          type="tel"
          placeholder="Enter your phone number"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone", {
            pattern: {
              value: /^[0-9+\-\s()]{7,20}$/,
              message: "Please enter a valid phone number.",
            },
          })}
        />

        {/* SUBJECT */}

        <Input
          id="subject"
          label="Subject"
          type="text"
          placeholder="How can we help?"
          error={errors.subject?.message}
          {...register("subject", {
            maxLength: {
              value: 100,
              message:
                "Subject cannot exceed 100 characters.",
            },
          })}
        />

        {/* MESSAGE */}

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="message"
            className="text-sm font-medium text-ink-light"
          >
            Message
          </label>

          <textarea
            id="message"
            rows={5}
            placeholder="Write your message..."
            className={`w-full rounded-lg border px-4 py-2.5 font-body text-ink outline-none transition-colors focus:border-coral ${
              errors.message
                ? "border-red-400"
                : "border-sand-dark"
            }`}
            {...register("message", {
              required: "Message is required.",
              minLength: {
                value: 10,
                message:
                  "Message must be at least 10 characters.",
              },
              maxLength: {
                value: 1000,
                message:
                  "Message cannot exceed 1000 characters.",
              },
            })}
          />

          {errors.message && (
            <span className="text-xs text-red-500">
              {errors.message.message}
            </span>
          )}
        </div>

        {/* SUBMIT */}

        <Button
          type="submit"
          loading={isLoading}
          disabled={isLoading}
          className="w-full"
        >
          {isLoading
            ? "Sending..."
            : "Send message"}
        </Button>

      </form>
    </section>
  );
}