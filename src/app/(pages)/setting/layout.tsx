"use client";

import Icon from "@/components/Icon";
import Loading from "@/components/Loading";
import { useTranslation } from "react-i18next";
import { Button, Select, SelectItem } from "@nextui-org/react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { Suspense } from "react";
import { useLocalizedRouter } from "@/hooks/useLocalizedRouter";

const SettingLayout = ({ children }: { children: React.ReactNode }) => {
  const params = useParams();
  const router = useRouter();
 const {t} =useTranslation();
  const settingParams = params.settingParams;
  const { push } = useLocalizedRouter();

  const handleSettingParams = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    let path = value === "profile" ? "/setting" : `/setting/${value}`;
    push(path);
  };

  return (
    <main className="grid md:grid-cols-[25%_1fr] gap-4 md:p-6 p-3">
      <aside className="">
        <div className="flex flex-col gap-3 max-md:hidden">
          {LinkProp.map((link) => (
            <Button
              key={link.value}
              as={Link}
              href={
                link.value === "profile" ? "/setting" : `/setting/${link.value}`
              }
              radius="sm"
              fullWidth
              variant={
                settingParams === link.value
                  ? "flat"
                  : !settingParams && link.value === "profile"
                  ? "flat"
                  : "light"
              }
              className="justify-start"
            >
              {link.icon} {t(link.label)}
            </Button>
          ))}
        </div>
        {/* <div className="md:hidden">
          <Select
            items={LinkProp}
            fullWidth
            defaultSelectedKeys={["profile"]}
            placeholder="Setting Navigation"
            aria-label="Navigation inside setting"
            selectorIcon={<Icon name="chevrons-up-down" />}
            radius="sm"
            onChange={handleSettingParams}
            selectedKeys={
              settingParams === "customization"
                ? ["customization"]
                : settingParams === "notification"
                ? ["notification"]
                : settingParams === "account"
                ? ["account"]
                : settingParams === "billing"
                ? ["billing"]
                : settingParams === "organization"
                ? ["organization"]
                : settingParams === "extension"
                ? ["extension"]
                : ["profile"]
            }
          >
            {(link) => (
              <SelectItem
                aria-label={link.label}
                key={link.value}
                startContent={<>{link.icon}</>}
              >
                {t(link.label)}
              </SelectItem>
            )}
          </Select>
        </div> */}
      </aside>
      <Suspense fallback={<Loading />}>{children}</Suspense>
    </main>
  );
};

export default SettingLayout;

export const LinkProp = [
  {
    label: "profile",
    value: "profile",
    icon: <Icon name="smile" />,
  },
  // {
  //   label: "customization",
  //   value: "customization",
  //   icon: <Icon name="cog" />,
  // },
  // {
  //   label: "notification",
  //   value: "notification",
  //   icon: <Icon name="bell" />,
  // },
  // {
  //   label: "account",
  //   value: "account",
  //   icon: <Icon name="key-round" />,
  // },
  // {
  //   label: "billing",
  //   value: "billing",
  //   icon: <Icon name="credit-card" />,
  // },
  // {
  //   label: "organization",
  //   value: "organization",
  //   icon: <Icon name="building" />,
  // },
  // {
  //   label: "extension",
  //   value: "extension",
  //   icon: <Icon name="zap" />,
  // },
];
