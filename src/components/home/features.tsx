"use client";

import { useState } from "react";
import { FaKey, FaPenToSquare, FaDownload } from "react-icons/fa6";

const featuresList = [
  {
    icon: <FaKey size={20} className="text-indigo-600" />,
    title: "Real-Time Analytics",
    text: "Get instant insights into your finances with live dashboards.",
    activeClasses: "border-indigo-600 bg-indigo-50",
  },
  {
    icon: <FaPenToSquare size={20} className="text-green-600" />,
    title: "Bank-Grade Security",
    text: "End-to-end encryption, 2FA, compliance with GDPR standards.",
    activeClasses: "border-green-600 bg-green-50",
  },
  {
    icon: <FaDownload size={20} className="text-orange-600" />,
    title: "Customizable Reports",
    text: "Export professional, audit-ready financial reports for tax or internal review.",
    activeClasses: "border-orange-600 bg-orange-50",
  },
];

const Features = () => {
  const [selectedFeature, setSelectedFeature] = useState(0);
  return (
    <div>
      {featuresList.map((item, index) => {
        const isActive = selectedFeature === index;
        const activeStyles = isActive ? item.activeClasses : "border-white bg-white";
        return (
          <div
            key={index}
            onMouseEnter={() => setSelectedFeature(index)}
            onMouseLeave={() => setSelectedFeature(0)}
            className={`flex items-start gap-4 cursor-pointer rounded-lg border p-6 transition ${activeStyles}`}
          >
            {item.icon}
            <div className="space-y-2">
              <h1 className="text-xl font-medium text-gray-700">
                {item.title}
              </h1>
              <p className="text-gray-600">{item.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Features;
