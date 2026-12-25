"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { UrlObject } from "url";

type LocalizedLinkProps = {
  href: string | UrlObject;
  children: React.ReactNode;
} & Omit<React.ComponentProps<typeof Link>, "href">;

export default function LocalizedLink({ href, children, ...props }: LocalizedLinkProps) {
  const searchParams = useSearchParams();
  const lang = searchParams.get("lang") ?? "en";

  let hrefWithLang: string | UrlObject;

  if (typeof href === "string") {
    hrefWithLang = `${href}${href.includes("?") ? "&" : "?"}lang=${lang}`;
  } else {
    const queryObj =
      typeof href.query === "object" && href.query !== null ? href.query : {};

    hrefWithLang = {
      ...href,
      query: {
        ...queryObj,
        lang,
      },
    };
  }

  return (
    <Link href={hrefWithLang} {...props}>
      {children}
    </Link>
  );
}
