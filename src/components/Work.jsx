import React from "react";
import WorkItem from "./WorkItem";
import { useTranslation } from "react-i18next";
import { workItems } from "../utils/constants";

const Work = () => {
  const { t } = useTranslation();

  return (
    <div name="work" className="w-full px-4 sm:px-8 md:px-16 lg:pl-32 text-gray-300 bg-[#0a192f]">
      <div className="max-w-[1300px] flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <p className="text-4xl font-bold inline border-b-4 text-gray-300 border-pink-600">
            {t("work")}
          </p>
          <p className="py-6 text-2xl">{t("checkout")}</p>
        </div>

        {/* Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Grid Item */}
          {workItems.map((item, index) => (
            <WorkItem
              key={index}
              imgLink={item.imgLink}
              workType={item.workType}
              workDesc={t(item.workDesc)}
              firstButton={t(item.firstButton)}
              secondButton={t(item.secondButton)}
              href1={item.href1}
              href2={item.href2}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;