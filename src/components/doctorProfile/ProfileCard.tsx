import { FC } from "react";
import Tag from "./Tag";
import { useTranslation } from "react-i18next";

interface ProfileCardProps {
  name: string;
  title: string;
  services: string;
  qualifications: string;
  reviews: number;
  experience: string;
  imageUrl: string;
  category: string;
}

const ProfileCard: FC<ProfileCardProps> = ({
  name,
  title,
  services,
  qualifications,
  reviews,
  experience,
  imageUrl,
  category,
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-neutral-white border border-neutral-light rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6">
      {/* Doctor Image */}
      <img
        src={imageUrl}
        alt={name}
        className="w-28 h-28 md:w-32 md:h-32 object-cover rounded-full ring-4 ring-primary-light shadow-sm"
      />

      {/* Doctor Info */}
      <div className="flex-1 space-y-2 text-center md:text-left">
        <h1 className="text-xl md:text-2xl font-bold text-primary-dark">{name}</h1>
        <p className="text-neutral-charcoal font-medium">{title}</p>
        <p className="text-neutral-gray text-sm">{category}</p>
        <p className="text-neutral-gray text-sm italic">{qualifications}</p>

        {/* Experience + Reviews */}
        <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-3">
          <Tag variant="primary">
            {experience}+ {t("yearsExperience")}
          </Tag>
          <Tag variant="secondary">
            {reviews}+ {t("reviews")}
          </Tag>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
