"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { Avatar } from "@nextui-org/react";

type VetProfileCardProps = {
  id: string;
  name: string;
  location: string;
  experience: number;
  imageUrl?: string;
  onBook?: () => void;
  onViewProfile?: () => void;
};

const VetProfileCard: React.FC<VetProfileCardProps> = ({
  id,
  name,
  location,
  experience,
  imageUrl,
  onBook,
  onViewProfile,
}) => {
  const router = useRouter();

  return (
    <div className="w-full max-w-xs bg-white rounded-xl shadow-md p-2 md:p-5 flex flex-col items-center hover:shadow-lg transition-shadow duration-300 border">
      {/* Profile Avatar */}
      <div className="mb-1 md:mb-4">
        <Avatar
          src={imageUrl}
          name={name.toUpperCase()}
          className="w-24 h-24 sm:w-28 sm:h-28 text-lg font-semibold"
          color="secondary"
          radius="full"
          fallback
        />
      </div>

      {/* Doctor Info */}
      <h3 className="text-sm md:text-lg font-semibold text-gray-900 text-center leading-tight">
        {name}
      </h3>

      <p className="hidden md:block text-xs text-gray-500 md:mt-1 mt-0 text-center px-1">
        {location} • {experience} yrs
      </p>

      <p className="md:hidden block text-xs text-gray-500 md:mt-1 mt-0 text-center px-1">
        {location}
      </p>
      <p className="md:hidden block text-xs text-gray-500 md:mt-1 mt-0 text-center px-1">
        {experience} yrs
      </p>

      {/* Actions */}
      <div className="md:mt-4 mt-2 w-full flex flex-col gap-2 sm:gap-3">
        <button
          onClick={() => router.push(`/profile/${id}`)}
          className="w-full border border-primary text-primary text-sm font-medium py-2 rounded-lg hover:bg-green-50 transition-colors focus:outline-none focus:ring-2 focus:ring-green-300"
          aria-label={`View profile of ${name}`}
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

export default VetProfileCard;
