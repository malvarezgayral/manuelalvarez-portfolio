import React from "react";
import { useTranslation } from "react-i18next";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import { Link } from "react-scroll";

const Footer = () => {
  const { t } = useTranslation();

  const quickLinks = [
    { name: t("home"), to: "home" },
    { name: t("about"), to: "about" },
    { name: t("skills"), to: "skills" },
    { name: t("work"), to: "work" },
    { name: t("contact"), to: "contact" },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/manuelalvarezgayral/",
      icon: <FaLinkedin className="text-2xl hover:text-blue-500 transition-colors" />
    },
    {
      name: "GitHub",
      url: "https://github.com/malvarezgayral",
      icon: <FaGithub className="text-2xl hover:text-gray-400 transition-colors" />
    },
    {
      name: "Email",
      url: "mailto:dsimonel@gmail.com",
      icon: <FaEnvelope className="text-2xl hover:text-pink-600 transition-colors" />
    }
  ];

  const services = [
    t("service_web_dev"),
    t("service_mobile_dev"), 
    t("service_backend_dev"),
    t("service_dapp_dev"),
    t("service_consulting")
  ];

  return (
    <footer className="bg-[#0a192f] text-gray-300 pt-16 pb-8 border-t border-gray-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">Manuel Álvarez</h3>
            <p className="text-gray-400 leading-relaxed">
              {t("footer_about")}
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-110 transition-transform"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">{t("quick_links")}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    className="text-gray-400 hover:text-pink-600 transition-colors cursor-pointer"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">{t("services")}</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index} className="text-gray-400 text-sm">
                  • {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">{t("contact_info")}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-pink-600" />
                <span className="text-gray-400 text-sm">{t("location")}</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-pink-600" />
                <a 
                  href="mailto:dsimonel@gmail.com" 
                  className="text-gray-400 text-sm hover:text-pink-600 transition-colors"
                >
                  dsimonel@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-pink-600" />
                <span className="text-gray-400 text-sm">{t("available_freelance")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Manuel Álvarez. {t("all_rights_reserved")}
            </div>
            <div className="text-gray-400 text-sm">
              {t("made_with")} ❤️ {t("using")} React & Tailwind CSS
            </div>
          </div>
        </div>

        {/* Back to Top */}
        <div className="text-center mt-8">
          <Link
            to="home"
            smooth={true}
            duration={800}
            className="inline-flex items-center justify-center w-12 h-12 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition-colors cursor-pointer shadow-lg hover:shadow-xl"
            aria-label="Back to top"
          >
            ↑
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
