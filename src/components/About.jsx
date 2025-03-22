import React from "react";
// import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";


const About = () => {
    const { t } = useTranslation();

    return (
        <div name="about" className="w-full pl-32 bg-[#0a192f] text-gray-300">
            <div className="flex flex-col justify-start items-center w-full h-full">
                <div className="w-full flex flex-col">
                    <div className="sm:text-left pb-8">
                        <p className="text-4xl font-bold inline border-b-4 border-pink-600">
                            {t("about")}
                        </p>
                    </div>
                    <div className="sm:text-left text-4xl font-white flex gap-2">
                        <p>{t("hi")}</p>
                        <p>{t("me")}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;