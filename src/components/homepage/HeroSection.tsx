"use client"
import Image from "next/image";
import vet from "../../assets/vet.png"
import { useRouter } from "next/navigation";
import SearchForm from "./SearchBar";
import { useTranslation } from "react-i18next";

export default function Hero() {

  const { t } = useTranslation();
  
  return (
    <section className="relative flex flex-col lg:flex-row items-center bg-gradient-to-br from-white to-green-50 min-h-screen py-6 lg:py-0">

      <div className="absolute top-4 left-4 w-32 h-32 lg:w-72 lg:h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-4 right-4 w-32 h-32 lg:w-72 lg:h-72 bg-yellow-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-4 lg:left-20 w-32 h-32 lg:w-72 lg:h-72 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 container mx-auto px-3 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12">
        {/* Left Content */}
        <div className="w-full lg:w-1/2 space-y-4 lg:space-y-8 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
          <h1 className="text-3xl lg:text-6xl font-bold text-gray-900 leading-tight ">
             {t("title")}{" "}
            <span className="text-primary relative inline-block">
                 {t("highlight")}
              <svg className="absolute -bottom-1 lg:-bottom-2 left-0 w-full h-1.5 lg:h-2 text-green-300" viewBox="0 0 100 10">
                <path d="M0,5 Q25,0 50,5 T100,5" stroke="currentColor" fill="none" strokeWidth="2"/>
              </svg>
            </span>
          </h1>
          <p className="text-base lg:text-xl text-gray-600 md:leading-relaxed leading-6 max-w-2xl mx-auto lg:mx-0">
             {t("description")}
              </p>

          <div className="w-full max-w-2xl mx-auto lg:mx-0">
            <SearchForm/>
          </div>
        </div>

        {/* Right Content - Image */}
        <div className="w-full lg:w-1/2 flex justify-center relative mt-6 lg:mt-0">
          <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none">
            <div className="relative">
              <Image
                src={vet}
                alt="Vet caring for pets and livestock"
                width={600}
                height={400}
                className="relative z-10 w-full h-auto"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}