"use client";

import { useResume } from "@/hooks/useResume";
import { LuMapPin, LuMail, LuPhone, LuUser, LuBriefcaseBusiness, LuLinkedin, LuGlobe } from "react-icons/lu";

const PersonalInfo1 = () => {
  const { resumeData, setResumeData } = useResume();
  if (!resumeData) return;
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold">Personal Information</h1>
        <p className="text-sm text-gray-600">
          Get started by adding some personal information.
        </p>
      </div>
      <div className="flex flex-col items-start gap-4">
        {/* <div>
          <label
            htmlFor="image"
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="border border-gray-600 rounded-full p-2.5 text-gray-600">
              <LuUser size={18} />
            </div>
            <p className="text-gray-600 font-medium">Upload User Image</p>
          </label>
          <input type="file" id="image" accept="image/*" className="hidden" />
        </div> */}
        {/* Full Name */}
        <div className="w-full space-y-2">
          <label
            htmlFor="name"
            className="text-gray-600 text-sm font-medium flex items-center gap-2"
          >
            <LuUser size={16} />
            Full Name
          </label>
          <input
            type="text"
            id="name"
            value={resumeData.personalInfo.fullName}
            onChange={(e) =>
              setResumeData((prev) => {
                if (prev)
                  return {
                    ...prev,
                    personalInfo: {
                      ...prev?.personalInfo,
                      fullName: e.target.value,
                    },
                  };
                else return null;
              })
            }
            placeholder="Enter your full name"
            className="border border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
          />
        </div>
        {/* Email Address */}
        <div className="w-full space-y-2">
          <label
            htmlFor="email"
            className="text-gray-600 text-sm font-medium flex items-center gap-2"
          >
            <LuMail size={16} />
            Email Address
          </label>
          <input
            type="text"
            id="email"
            value={resumeData.personalInfo.email}
            onChange={(e) =>
              setResumeData((prev) => {
                if (prev)
                  return {
                    ...prev,
                    personalInfo: {
                      ...prev?.personalInfo,
                      email: e.target.value,
                    },
                  };
                else return null;
              })
            }
            placeholder="Enter your email address"
            className="border border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
          />
        </div>
        {/* Phone Number */}
        <div className="w-full space-y-2">
          <label
            htmlFor="phone"
            className="text-gray-600 text-sm font-medium flex items-center gap-2"
          >
            <LuPhone size={16} />
            Phone Number
          </label>
          <input
            type="text"
            id="phone"
            value={resumeData.personalInfo.phone}
            onChange={(e) =>
              setResumeData((prev) => {
                if (prev)
                  return {
                    ...prev,
                    personalInfo: {
                      ...prev?.personalInfo,
                      phone: e.target.value,
                    },
                  };
                else return null;
              })
            }
            placeholder="Enter your phone number"
            className="border border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
          />
        </div>
        {/* Location */}
        <div className="w-full space-y-2">
          <label
            htmlFor="location"
            className="text-gray-600 text-sm font-medium flex items-center gap-2"
          >
            <LuMapPin size={16} />
            Location
          </label>
          <input
            type="text"
            id="location"
            value={resumeData.personalInfo.location}
            onChange={(e) =>
              setResumeData((prev) => {
                if (prev)
                  return {
                    ...prev,
                    personalInfo: {
                      ...prev?.personalInfo,
                      location: e.target.value,
                    },
                  };
                else return null;
              })
            }
            placeholder="Enter your location"
            className="border border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
          />
        </div>
        {/* Profession */}
        <div className="w-full space-y-2">
          <label
            htmlFor="profession"
            className="text-gray-600 text-sm font-medium flex items-center gap-2"
          >
            <LuBriefcaseBusiness size={16} />
            Profession
          </label>
          <input
            type="text"
            id="profession"
            value={resumeData.personalInfo.profession}
            onChange={(e) =>
              setResumeData((prev) => {
                if (prev)
                  return {
                    ...prev,
                    personalInfo: {
                      ...prev?.personalInfo,
                      profession: e.target.value,
                    },
                  };
                else return null;
              })
            }
            placeholder="Enter your profession"
            className="border border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
          />
        </div>
        {/* LinkedIn */}
        <div className="w-full space-y-2">
          <label
            htmlFor="linkedin"
            className="text-gray-600 text-sm font-medium flex items-center gap-2"
          >
            <LuLinkedin size={16} />
            LinkedIn Profile
          </label>
          <input
            type="text"
            id="linkediin"
            value={resumeData.personalInfo.linkedin}
            onChange={(e) =>
              setResumeData((prev) => {
                if (prev)
                  return {
                    ...prev,
                    personalInfo: {
                      ...prev?.personalInfo,
                      linkedin: e.target.value,
                    },
                  };
                else return null;
              })
            }
            placeholder="Enter your LinkedIn profile URL"
            className="border border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
          />
        </div>
        {/* Personal Website */}
        <div className="w-full space-y-2">
          <label
            htmlFor="website"
            className="text-gray-600 text-sm font-medium flex items-center gap-2"
          >
            <LuGlobe size={16} />
            Personal Website
          </label>
          <input
            type="text"
            id="website"
            value={resumeData.personalInfo.website}
            onChange={(e) =>
              setResumeData((prev) => {
                if (prev)
                  return {
                    ...prev,
                    personalInfo: {
                      ...prev?.personalInfo,
                      website: e.target.value,
                    },
                  };
                else return null;
              })
            }
            placeholder="Enter your personal website URL"
            className="border border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo1;
