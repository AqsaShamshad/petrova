"use client";

import { Accordion, AccordionItem, Button } from "@nextui-org/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FaLeaf, FaQuestionCircle, FaMobileAlt, FaUserPlus, FaListAlt } from "react-icons/fa";

const Help = () => {
  const { t, i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';
  const faqs = [
    {
      question: t("faq_1_question"),
      answer: t("faq_1_answer"),
      icon: <FaUserPlus className="text-primary" />,
    },
    {
      question: t("faq_2_question"),
      answer: t("faq_2_answer"),
      icon: <FaListAlt className="text-primary" />,
    },
    {
      question: t("faq_3_question"),
      answer: t("faq_3_answer"),
      icon: <FaLeaf className="text-primary" />,
    },
    {
      question: t("faq_4_question"),
      answer: t("faq_4_answer"),
      icon: <FaMobileAlt className="text-primary" />,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto px-6"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="text-center md:mb-9 mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block mb-4"
        >
          <FaQuestionCircle className="text-5xl text-primary opacity-80" />
        </motion.div>
        <h2 className="text-4xl font-extrabold text-primary mb-3 tracking-tight">
          {t("need_help")}
        </h2>
        <p className="text-lg text-gray-600 max-w-lg mx-auto">
          {t("help_description")}
        </p>
      </div>

      <Accordion
        isCompact
        variant="light"
        showDivider={false}
        className="rounded-xl border border-gray-200 shadow-lg bg-gradient-to-b from-white to-gray-50/50"
        itemClasses={{
          base: "px-4 py-2",
          title: "font-medium text-primary",
          trigger: "py-4 hover:bg-gray-50/50 rounded-lg px-2",
          content: "pt-0 pb-4 px-2 text-gray-600",
        }}
      >
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            aria-label={faq.question}
            title={
              <div className="flex items-center space-x-3">
                <span className="text-xl">{faq.icon}</span>
                <span className="font-semibold text-lg">{faq.question}</span>
              </div>
            }
            className="group"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-base pl-9"
            >
              {faq.answer}
            </motion.p>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-10 text-center">
        <p className="text-gray-600 mb-4">{t("still_have_questions")}</p>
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

export default Help;
