import React from "react";
import { useTranslation } from "react-i18next";
import { FaCode, FaRocket, FaUsers, FaLightbulb } from "react-icons/fa";
import manuelProfile from "../assets/manuelprofile.png";

const About = () => {
    const { t } = useTranslation();

    const highlights = [
        {
            icon: <FaCode className="text-pink-600 text-3xl" />,
            title: t("exp_title"),
            description: t("exp_desc")
        },
        {
            icon: <FaRocket className="text-cyan-400 text-3xl" />,
            title: t("innovation_title"),
            description: t("innovation_desc")
        },
        {
            icon: <FaUsers className="text-green-400 text-3xl" />,
            title: t("collaboration_title"),
            description: t("collaboration_desc")
        },
        {
            icon: <FaLightbulb className="text-yellow-400 text-3xl" />,
            title: t("learning_title"),
            description: t("learning_desc")
        }
    ];

    return (
        <div name="about" className="w-full px-4 sm:px-8 md:px-16 lg:pl-32 bg-[#0a192f] text-gray-300">
            <div className="max-w-[1300px] flex flex-col justify-center w-full h-full">
                <div className="pb-8">
                    <p className="text-4xl font-bold inline border-b-4 border-pink-600">
                        {t("about")}
                    </p>
                </div>

                {/* Main About Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Text Content */}
                    <div className="space-y-6">
                        <div>
                            <p className="text-2xl font-semibold text-gray-300 mb-4">
                                {t("hi")}
                            </p>
                            <p className="text-lg text-gray-400 leading-relaxed">
                                {t("me")}
                            </p>
                        </div>
                        
                        <div>
                            <p className="text-lg text-gray-400 leading-relaxed">
                                {t("about_detailed")}
                            </p>
                        </div>

                        <div>
                            <p className="text-lg text-gray-400 leading-relaxed">
                                {t("passion")}
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
                            <div className="text-center">
                                <p className="text-3xl font-bold text-pink-600">3+</p>
                                <p className="text-sm text-gray-400">{t("years_exp")}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-3xl font-bold text-cyan-400">15+</p>
                                <p className="text-sm text-gray-400">{t("projects")}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-3xl font-bold text-green-400">10+</p>
                                <p className="text-sm text-gray-400">{t("technologies")}</p>
                            </div>
                        </div>
                    </div>

                    {/* Profile Image */}
                    <div className="flex justify-center lg:order-last">
                        <div className="relative">
                            <div className="w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-pink-600 shadow-2xl">
                                <img 
                                    src={manuelProfile} 
                                    alt="Manuel Álvarez" 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-400 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                </div>

                {/* Highlights Section */}
                <div className="mt-16">
                    <h3 className="text-2xl font-bold text-center text-gray-300 mb-8">
                        {t("what_drives_me")}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {highlights.map((highlight, index) => (
                            <div 
                                key={index}
                                className="bg-[#112240] p-6 rounded-lg text-center hover:bg-[#1a365d] transition-colors duration-300 border border-gray-700 hover:border-pink-600"
                            >
                                <div className="flex justify-center mb-4">
                                    {highlight.icon}
                                </div>
                                <h4 className="text-lg font-semibold text-gray-300 mb-2">
                                    {highlight.title}
                                </h4>
                                <p className="text-sm text-gray-400">
                                    {highlight.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;