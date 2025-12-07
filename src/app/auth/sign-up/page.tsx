"use client";

import LoadingSpinner from "@/components/general/loading-spinner";
import { authClient } from "@/lib/auth/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type Dispatch, type SetStateAction } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaUser, FaEnvelope, FaLock, FaGithub } from "react-icons/fa6";
import z from "zod";

const SignUpSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: "Name must be at least 1 character." }),
  email: z.email({ error: "Please enter a valid email." }),
  password: z
    .string()
    .trim()
    .min(8, { error: "Password must be at least 8 characters." }),
});

type SignUpForm = z.infer<typeof SignUpSchema>;

export const handleSocialSignIn = async (
  setIsSocial: Dispatch<SetStateAction<boolean>>
) => {
  setIsSocial(true);
  try {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/app",
    });
  } catch (error) {
    console.error(error);
    toast.error("Failed to sign in with GitHub.");
  } finally {
    setIsSocial(false);
  }
};

const SignUpPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpForm>({
    resolver: zodResolver(SignUpSchema),
  });
  const [isSocial, setIsSocial] = useState(false);
  const router = useRouter();

  const attempting = isSubmitting || isSocial;

  const handleSignUp = async (formData: SignUpForm) => {
    await authClient.signUp.email(
      {
        ...formData,
        callbackURL: "/app",
      },
      {
        onError: (error) => {
          toast.error(error.error.message || "Failed to sign up.");
        },
        onSuccess: () => {
          toast.success("Account created successfully!");
          router.push("/app");
        },
      }
    );
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-xl border border-gray-300 p-6 flex flex-col items-center gap-4">
        <h1 className="text-3xl font-medium">Sign up</h1>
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
          onSubmit={handleSubmit(handleSignUp)}
          className="flex flex-col items-center gap-4"
        >
          <div>
            <div className="flex gap-2 items-center border border-gray-300 py-3 px-5 rounded-full">
              <FaUser />
              <input
                {...register("name")}
                type="text"
                className="outline-none"
                placeholder="Name"
              />
            </div>
          </div>
          {errors.name && (
            <p className="text-sm text-red-500">
              {errors.name.message || "Invalid name."}
            </p>
          )}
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
              "Sign up"
            )}
          </button>
          <p className="text-sm text-gray-500">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-green-500 font-medium">
              Click here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;
