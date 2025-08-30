import React from "react";
import { useTranslation } from "react-i18next";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaDatabase,
  FaBootstrap,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiExpress,
  SiFlask,
  SiFirebase,
  SiVercel,
  SiVite,
  SiTypescript,
} from "react-icons/si";

const Skills = () => {
  const { t } = useTranslation();

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", icon: <FaHtml5 className="text-orange-500" />, level: 90 },
        { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" />, level: 85 },
        { name: "JavaScript", icon: <FaJs className="text-yellow-400" />, level: 88 },
        { name: "TypeScript", icon: <SiTypescript className="text-blue-600" />, level: 75 },
        { name: "React", icon: <FaReact className="text-cyan-400" />, level: 85 },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" />, level: 80 },
        { name: "Bootstrap", icon: <FaBootstrap className="text-purple-600" />, level: 75 },
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs className="text-green-500" />, level: 80 },
        { name: "Python", icon: <FaPython className="text-blue-400" />, level: 85 },
        { name: "Express.js", icon: <SiExpress className="text-gray-600" />, level: 75 },
        { name: "Flask", icon: <SiFlask className="text-gray-300" />, level: 80 },
      ]
    },
    {
      title: "Database",
      skills: [
        { name: "MongoDB", icon: <SiMongodb className="text-green-600" />, level: 75 },
        { name: "MySQL", icon: <SiMysql className="text-orange-600" />, level: 80 },
        { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-700" />, level: 70 },
        { name: "Firebase", icon: <SiFirebase className="text-yellow-500" />, level: 75 },
      ]
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", icon: <FaGitAlt className="text-orange-600" />, level: 85 },
        { name: "Vite", icon: <SiVite className="text-purple-500" />, level: 80 },
        { name: "Vercel", icon: <SiVercel className="text-black" />, level: 75 },
      ]
    }
  ];

  return (
    <div name="skills" className="w-full px-4 sm:px-8 md:px-16 lg:pl-32 bg-[#0a192f] text-gray-300">
      <div className="max-w-[1300px] flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <p className="text-4xl font-bold inline border-b-4 text-gray-300 border-pink-600">
            {t("skills")}
          </p>
          <p className="py-6 text-2xl">{t("tech")}</p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-[#112240] p-6 rounded-lg shadow-lg hover:bg-[#1a365d] transition-colors duration-300"
            >
              <h3 className="text-2xl font-bold text-pink-600 mb-6">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{skill.icon}</div>
                      <span className="text-lg font-medium">{skill.name}</span>
                    </div>
                    <div className="w-24 sm:w-32 bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-pink-600 to-cyan-400 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Technologies */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-center text-gray-300 mb-8">
            {t("other_techs")}
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "OpenAI API",
              "REST APIs", 
              "JSON",
              "Responsive Design",
              "Web3",
              "DApps",
              "Agile/Scrum",
              "Docker",
              "Linux"
            ].map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-[#112240] rounded-full border border-pink-600 hover:bg-pink-600 hover:text-white transition-colors duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
