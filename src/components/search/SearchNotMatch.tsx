import React from "react";
import { useTranslation } from "react-i18next";

const SearchNotMatch = () => {

const {t} =useTranslation();
   return (
    <div className="flex items-center justify-center border rounded-md h-60">
     {t("noMatch")}
    </div>
  );
};

export default SearchNotMatch;
