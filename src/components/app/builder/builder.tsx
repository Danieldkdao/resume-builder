"use client";

import { useEffect, useState } from "react";
import Resume from "@/components/app/builder/resume";
import ResumeEditor from "@/components/app/builder/editor";
import { useParams } from "next/navigation";
import { useResume } from "@/hooks/useResume";
import { fetchResume } from "@/lib/actions";
import Link from "next/link";
import LoadingSpinner from "@/components/general/loading-spinner";

const Builder = () => {
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { resumeData, setResumeData } = useResume();
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id || Array.isArray(id)) return;
    setLoading(true);
    const getSetResume = async () => {
      try {
        const resume = await fetchResume(id);
        setResumeData(resume);
      } catch (error) {
        console.error(error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    getSetResume();
  }, [id]);

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <LoadingSpinner
          color="border-gray-500"
          thickness="border-2"
          size="size-10"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full flex flex-col items-center gap-2 bg-white p-5 border border-red-300">
        <h1 className="text-3xl font-semibold text-red-700">
          Something went wrong
        </h1>
        <p className="max-w-md text-red-600 text-center">
          We couldn&apos;t load this resume right now. Please try again later.
        </p>

        <Link href="/app">
          <button className="rounded-full bg-red-500 px-6 py-3 text-white shadow-sm transition hover:bg-red-600 cursor-pointer">
            Back to dashboard
          </button>
        </Link>
      </div>
    );
  }

  if (!resumeData) {
    return (
      <div className="w-full flex flex-col items-center gap-2 bg-white p-5 border border-gray-300">
        <h1 className="text-3xl font-semibold text-gray-900">
          Resume not found
        </h1>
        <p className="max-w-md text-gray-600 text-center">
          This resume doesn&apos;t exist or might have been deleted.
        </p>

        <Link href="/app">
          <button className="rounded-full bg-green-500 px-6 py-3 text-white shadow-sm transition hover:bg-green-600 cursor-pointer">
            Back to dashboard
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="lg:grid lg:grid-cols-12 items-start gap-8 space-y-8 w-full">
      <ResumeEditor />
      <Resume />
    </div>
  );
};

export default Builder;
