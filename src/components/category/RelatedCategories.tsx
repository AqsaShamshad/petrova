import { categories } from "@/utils/categories";
import Link from "next/link";
import { Chip, Tooltip } from "@nextui-org/react";
import { useTranslation } from "react-i18next";

export default function RelatedCategories({
  currentCategory,
  excludeCurrent = true,
  variant: variantProp = "flat",
  size: sizeProp = "md",
  maxItems = 5,
  showTitle = true
}: {
  currentCategory: string;
  excludeCurrent?: boolean;
  variant?: "solid" | "bordered" | "flat" | "faded" | "shadow" | "dot";
  size?: "sm" | "md" | "lg";
  maxItems?: number;
  showTitle?: boolean;
}) {
  const { t } = useTranslation();
  
  // Find the current category object
  const category = categories.find((cat) => cat.value === currentCategory);

  if (!category || !category.related || category.related.length === 0) {
    return null;
  }

  // Get related category objects with limit
  const related = categories
    .filter((cat) =>
      category.related?.includes(cat.value) &&
      (!excludeCurrent || cat.value !== currentCategory)
    )
    .slice(0, maxItems);

  if (related.length === 0) {
    return null;
  }

  return (
    <div className="mb-6">
      {showTitle && (
        <div className="flex items-center gap-2 mb-3">
          <h3 className="text-lmd font-normal">{t("alsoRelated")}</h3>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        {related.map((cat) => (
          <Link key={cat.value} href={`/category/${cat.value}`}>
            <Chip
              variant={variantProp}
              size={sizeProp}
              className={`
                cursor-pointer 
                transition-all 
                hover:scale-105 
                hover:shadow-sm
                active:scale-95
                bg-primary
                text-white
                ${sizeProp === 'lg' ? 'px-4 py-2' : ''}
                w-32 h-10
                rounded-md
              `}
              classNames={{
                base: "border border-opacity-30",
                content: "font-medium"
              }}
            >
              {t(`${cat.value}`)}
            </Chip>
          </Link>
        ))}
      </div>
    </div>
  );
}