"use client";

import { useTranslation } from "react-i18next";

export default function ProductsHeader() {
    const { t } = useTranslation();

    return (
        <div className="mb-6 md:mb-8 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {t("all_title")}
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
                {t("all_subtitle")}
            </p>
        </div>
    );
}
