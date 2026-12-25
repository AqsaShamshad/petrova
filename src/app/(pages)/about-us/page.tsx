"use client";

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaLeaf, FaPaw, FaBook, FaUsers, FaGlobe } from "react-icons/fa";

const AboutUs = () => {
  const { t, i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto md:px-6 px-3"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block mb-4"
        >
          <div className="flex items-center justify-center space-x-2">
            <FaLeaf className="text-4xl text-primary" />
            <FaPaw className="text-4xl text-primary" />
          </div>
        </motion.div>
        <h2 className="text-4xl  font-extrabold text-primary mb-3 tracking-tight">
          {t("about_us")}
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {t("about_tagline")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl border border-gray-200 shadow-md md:p-6 p-4 hover:shadow-lg transition-all duration-300"
        >
          <div className="flex md:flex-row flex-col  items-start space-x-4">
            <div className="bg-primary/10 p-3 rounded-full">
              <FaBook className="text-xl text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-primary md:mb-2">{t("our_mission")}</h3>
              <p className="text-gray-600">
                {t("mission_description")}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl border border-gray-200 shadow-md md:p-6 p-4 hover:shadow-lg transition-all duration-300"
        >
          <div className="flex md:flex-row flex-col space-x-4 items-start">
            <div className="bg-primary/10 p-3 rounded-full">
              <FaGlobe className="text-xl text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-primary md:mb-2">{t("our_vision")}</h3>
              <p className="text-gray-600">
                {t("vision_description")}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-md p-6 md:p-8 mb-12">
        <h3 className="text-2xl font-bold text-primary md:mb-6">{t("our_story")}</h3>
        <div className="space-y-4 text-gray-600">
          <p>{t("story_paragraph1")}</p>
          <p>{t("story_paragraph2")}</p>
          <p>{t("story_paragraph3")}</p>
        </div>
      </div>

    </motion.section>
  );
};

export default AboutUs;