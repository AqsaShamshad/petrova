"use client";

import { useTranslation } from "react-i18next";
import logo from "../assets/Logo.jpg";
import Image from "next/image";

export default function Footer() {
  const { t } = useTranslation();

  const whatsappNumber = "+923346529748"; 
  const displayNumber = "+92334 6529748";

  return (
    <footer className="bg-primary text-neutral-white md:py-12 py-4 px-4 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Logo + Contact Section */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <Image
                src={logo}
                alt="Company Logo"
                width={60}
                height={60}
                className="object-contain rounded-full"
              />
            </div>

            <div className="space-y-2 md:space-y-3 text-sm leading-relaxed">
              <p className="flex items-start gap-2">
                <span className="font-semibold text-neutral-light min-w-20">
                  {t("address_label")}
                </span>
                <span>
                  Office #2, Ground Floor, Sitara Techno Park, Faisalabad
                </span>
              </p>

              <p className="flex items-start gap-2">
                <span className="font-semibold text-neutral-light min-w-20">
                  {t("phone_label")}
                </span>
                <a
                  href={`tel:${whatsappNumber}`}
                  className="text-accent-teal hover:text-accent-yellow transition"
                >
                  {displayNumber}
                </a>
              </p>

              <p className="flex items-start gap-2">
                <span className="font-semibold text-neutral-light min-w-20">
                  {t("email_label")}
                </span>
                <a
                  href="mailto:lapfarm.official@gmail.com"
                  className="text-accent-yellow hover:text-accent-teal transition"
                >
                  lapfarm.official@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-semibold text-xl md:mb-6 mb-3 text-neutral-light">
              {t("useful_links")}
            </h3>

            <ul className="space-y-2 md:space-y-3">
              {["about", "contact", "services", "blog"].map((key) => (
                <li key={key}>
                  <a
                    href="#"
                    className="text-neutral-white text-sm  hover:text-accent-yellow transition block"
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Specialist */}
          <div>
            <h3 className="font-semibold text-xl md:mb-6 mb-3 text-neutral-light">
              {t("top_specialist")}
            </h3>

            <ul className="space-y-2 md:space-y-3 text-neutral-white text-sm">
              {[
                "consultant_diagnostic_microbiologist",
                "dairy_managers",
                "equine_doctor",
                "exotic_animal_doctor",
                "fattening_managers",
                "general_physician",
                "livestock_doctor",
              ].map((key) => (
                <li key={key}>{t(key)}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-primary-light flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-light text-sm text-center md:text-left">
            {t("footer_rights")}
          </p>

                </div>
      </div>
    </footer>
  );
}
