"use client";

import React from "react";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

export default function VerificationCard({ status }: { status: string }) {
  const { t } = useTranslation();
  const verified = status === "VERIFIED";

  return (
    <div className="bg-white rounded-xl shadow-sm border p-4 flex items-start space-x-3">
      <div
        className={`p-2 rounded-lg ${
          verified ? "bg-green-100" : "bg-yellow-100"
        }`}
      >
        <Icon name="shield" size={20} />
      </div>

      <div>
        <h3 className="font-semibold text-gray-800">
          {t("verificationStatus")}
        </h3>
        <p className="text-sm text-gray-600">
          {verified
            ? t("verifiedMessage")
            : t("pendingMessage")}
        </p>
      </div>
    </div>
  );
}
