"use client";

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaPaperPlane, FaWhatsapp } from "react-icons/fa";

const ContactUs = () => {
  const { t, i18n } = useTranslation();

  const isUrdu = i18n.language === 'ur';
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto px-6"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="text-center mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block mb-4"
        >
          <FaPaperPlane className="text-5xl text-primary opacity-80" />
        </motion.div>
        <h2 className="text-4xl font-extrabold text-primary mb-3 tracking-tight">
          {t("contact_us")}
        </h2>
        <p className="text-lg text-gray-600 max-w-lg mx-auto">
          {t("get_in_touch")}
        </p>
      </div>
      <div className="flex justify-center mb-8">
        <motion.a
          href="https://wa.me/923346529748"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl border border-gray-200 shadow-md p-6 hover:shadow-lg transition-all duration-300 flex items-center space-x-4"
        >
          <div className="bg-primary/10 p-3 rounded-full">
            <FaWhatsapp className="text-xl text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-primary mb-1">{t("whatsapp_us")}</h3>
            <p className="text-gray-600">{t("click_to_chat")}</p>
          </div>
        </motion.a>
      </div>

      {/* Contact Form */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-md p-6 md:p-8">
        <h3 className="text-2xl font-bold text-primary mb-6 text-center">{t("send_message_title")}</h3>

        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">{t("name_label")}</label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                placeholder={t("name_placeholder")}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">{t("email_label")}</label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                placeholder={t("emailAddress")}
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">{t("subject_label")}</label>
            <input
              type="text"
              id="subject"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
              placeholder={t("subject_placeholder")}
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">{t("message_label")}</label>
            <textarea
              id="message"
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
              placeholder={t("message_placeholder")}
            ></textarea>
          </div>

          <div className="pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-opacity-90 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
            >
              <FaPaperPlane />
              <span>{t("send_message_button")}</span>
            </motion.button>
          </div>
        </form>
      </div>
    </motion.section>
  );
};

export default ContactUs;