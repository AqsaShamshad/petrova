"use client";

import { Button } from "@nextui-org/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaQuestionCircle, FaLeaf, FaPaw, FaSearch } from "react-icons/fa";

const FAQPage = () => {
  const { t, i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';
  const [searchTerm, setSearchTerm] = useState("");
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index: any) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqCategories = [

    {
      id: 'animals',
      title: t("faq_animals_title"),
      icon: <FaPaw className="text-primary" />,
      questions: [
        { q: t("faq_animals_q1"), a: t("faq_animals_a1") },
        { q: t("faq_animals_q2"), a: t("faq_animals_a2") },
        { q: t("faq_animals_q3"), a: t("faq_animals_a3") }
      ]
    },
       
    {
      id: 'plants',
      title: t("faq_plants_title"),
      icon: <FaLeaf className="text-primary" />,
      questions: [
        { q: t("faq_plants_q1"), a: t("faq_plants_a1") },
        { q: t("faq_plants_q2"), a: t("faq_plants_a2") },
        { q: t("faq_plants_q3"), a: t("faq_plants_a3") }
      ]
    },
     {
      id: 'general',
      title: t("faq_general_title"),
      icon: <FaQuestionCircle className="text-primary" />,
      questions: [
        { q: t("faq_general_q1"), a: t("faq_general_a1") },
        { q: t("faq_general_q2"), a: t("faq_general_a2") },
        { q: t("faq_general_q3"), a: t("faq_general_a3") }
      ]
    }
  ];

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(item =>
      item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto md:px-6 px-4"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="text-center md:mb-12 mb-6">
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block md:mb-4"
          >
            <FaQuestionCircle className="md:text-5xl text-3xl text-primary opacity-80" />
          </motion.div>
          <h2 className="md:text-4xl text-2xl font-extrabold text-primary mb-3 tracking-tight">
            {t("faq_title")}
          </h2>
        </div>
        <p className="md:text-lg text-base text-gray-600 max-w-lg mx-auto">
          {t("faq_subtitle")}
        </p>
      </div>

      {/* Search Bar */}
      <div className="md:mb-10 mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder={t("faq_search_placeholder")}
            className="w-full px-5 py-3 pr-12 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* FAQ Categories */}
      <div className="space-y-8">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: catIndex * 0.1 }}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <div className="flex items-center bg-gray-50 md:px-6 md:py-4 px-4 py-2 border-b border-gray-200">
                <div className="mr-3 md:text-xl text-lg">
                  {category.icon}
                </div>
                <h3 className="md:text-xl text-lg font-semibold text-primary">
                  {category.title}
                </h3>
              </div>

              <div className="divide-y divide-gray-200">
                {category.questions.map((item, index) => (
                  <div key={index} className="md:px-6 md:py-4 px-4 py-2">
                    <button
                      className="flex justify-between items-center w-full text-left"
                      onClick={() => toggleAccordion(`${catIndex}-${index}`)}
                    >
                      <span className="font-medium text-gray-800">
                        {item.q}
                      </span>
                      <span className="ml-2 text-primary">
                        {activeIndex === `${catIndex}-${index}` ? '−' : '+'}
                      </span>
                    </button>

                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: activeIndex === `${catIndex}-${index}` ? 'auto' : 0,
                        opacity: activeIndex === `${catIndex}-${index}` ? 1 : 0
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 text-gray-600">
                        {item.a}
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-500">
              {t("faq_no_results")}
            </p>
          </div>
        )}
      </div>

      {/* Still have questions section */}
      <div className="md:mt-16 mt-7 text-center">
        <h3 className="md:text-2xl text-lg font-bold text-primary mb-4">
          {t("faq_contact_title")}
        </h3>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          {t("faq_contact_text")}
        </p>
        <Link href="/contact-us">
          <Button
            className="px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-opacity-90 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            {t("contact_support")}
          </Button>
        </Link>
      </div>
    </motion.section>
  );
};

export default FAQPage;