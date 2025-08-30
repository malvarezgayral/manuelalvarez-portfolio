import React from "react";
import { HiArrowNarrowRight } from "react-icons/hi";
import { useTranslation } from "react-i18next";
import { Link } from "react-scroll";

const Home = () => {

  const { t } = useTranslation();

  return (
    <div name="home" className="w-full pt-28 px-4 sm:px-8 md:px-16 lg:pl-32 bg-[#0a192f]">
      {/* Container */}
      <div className="max-w-[1300px] flex flex-col justify-center items-start">
        <p className="text-pink-600 text-xl sm:text-2xl animate-pulse">{t("hi2")}</p>
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#ccd6f6] leading-tight">
          Álvarez Manuel
        </h1>
        <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#8892b0] leading-tight">
          {t("iam")}
        </h2>
        <p className="text-[#8892b0] py-4 max-w-3xl text-sm sm:text-base md:text-lg leading-relaxed">{t("brief")}</p>
        <div className="mt-4">
          <Link to="work" smooth={true} duration={500}>
            <button className="text-white border-2 border-pink-600 px-6 py-3 my-2 flex items-center group hover:bg-pink-600 transition-all duration-300 rounded-md">
              {t("view")}
              <span className="group-hover:rotate-90 duration-300 ml-3">
                <HiArrowNarrowRight />
              </span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;