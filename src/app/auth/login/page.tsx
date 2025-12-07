"use client";

import { authClient } from "@/lib/auth/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaGithub, FaEnvelope, FaLock } from "react-icons/fa6";
import z from "zod";
import { handleSocialSignIn } from "../sign-up/page";
import LoadingSpinner from "@/components/general/loading-spinner";

const signInSchema = z.object({
  email: z.email({ error: "Please enter a valid email." }),
  password: z
    .string()
    .trim()
    .min(8, { error: "Password must be at least 8 characters." }),
});

type SignInForm = z.infer<typeof signInSchema>;

const SignInPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
  });
  const [isSocial, setIsSocial] = useState(false);

  const attempting = isSubmitting || isSocial;

  const handleSignIn = async (formData: SignInForm) => {
    await authClient.signIn.email(
      {
        ...formData,
        callbackURL: "/app",
      },
      {
        onError: (error) => {
          toast.error(error.error.message || "Failed to sign in.");
        },
        onSuccess: () => {
          toast.success("User signed in successfully!");
        },
      }
    );
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-xl border border-gray-300 p-6 flex flex-col items-center gap-4">
        <h1 className="text-3xl font-medium">Sign in</h1>
        <button
          disabled={attempting}
          onClick={() => handleSocialSignIn(setIsSocial)}
          className={`py-3 w-full rounded-full bg-green-500 text-white ${
            attempting
              ? "cursor-not-allowed opacity-60"
              : "cursor-pointer hover:bg-green-500/80"
          } transition flex items-center gap-2 justify-center`}
        >
          <FaGithub />
          {attempting ? (
            <LoadingSpinner
              color="border-white"
              thickness="border-2"
              size="size-4"
            />
          ) : (
            "GitHub"
          )}
        </button>
        <div className="flex items-center gap-2 text-gray-600 w-full">
          <hr className="flex-1 text-gray-300" />
          OR
          <hr className="flex-1 text-gray-300" />
        </div>
        <form
          onSubmit={handleSubmit(handleSignIn)}
          className="flex flex-col items-center gap-4"
        >
          <div>
            <div className="flex gap-2 items-center border border-gray-300 py-3 px-5 rounded-full">
              <FaEnvelope />
              <input
                {...register("email")}
                type="text"
                className="outline-none"
                placeholder="Email"
              />
            </div>
            {errors.email && (
              <p className="text-sm text-red-500">
                {errors.email.message || "Invalid email."}
              </p>
            )}
          </div>
          <div>
            <div className="flex gap-2 items-center border border-gray-300 py-3 px-5 rounded-full">
              <FaLock />
              <input
                {...register("password")}
                type="password"
                className="outline-none"
                placeholder="Password"
              />
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">
                {errors.password.message || "Invalid password."}
              </p>
            )}
          </div>

          <button
            disabled={attempting}
            className={`py-3 w-full rounded-full bg-green-500 text-white ${
              attempting
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer hover:bg-green-500/80"
            } transition flex justify-center`}
          >
            {attempting ? (
              <LoadingSpinner
                color="border-white"
                thickness="border-2"
                size="size-4"
              />
            ) : (
              "Sign in"
            )}
          </button>
          <p className="text-sm text-gray-500">
            Don't have an account?{" "}
            <Link href="/auth/sign-up" className="text-green-500 font-medium">
              Click here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignInPage;
