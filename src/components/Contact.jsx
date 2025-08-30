// import Loader from "react-loaders";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();
  const formRef = useRef();

  const contacto = t("contact");
  let contStr = [];

  for (let i = 0; i < contacto.length; i++) {
    contStr.push(contacto.charAt(i));
  }

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ruoppbo",
        "template_jp7eobg",
        formRef.current,
        "AhFuuH51hDZWlaVB9"
      )
      .then(
        () => {
          alert(t("msg_ok"));
          window.location.reload(false);
        },
        () => {
          alert(t("msg_fail"));
        }
      );
  };

  return (
    <div name="contact" className="w-full px-4 sm:px-8 md:px-16 lg:pl-32 bg-[#0a192f] text-gray-300">
      <div className="max-w-[1300px] flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <p className="text-4xl font-bold inline border-b-4 border-pink-600">
            {t("contact")}
          </p>
          <p className="py-6 text-2xl">{t("get_in_touch")}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-300 mb-4">{t("cont")}</h3>
              <p className="text-lg text-gray-400 leading-relaxed mb-6">
                {t("interest")}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">📧</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold">{t("email_me")}</h4>
                  <p className="text-gray-400">dsimonel@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-cyan-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">💼</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold">{t("freelance_available")}</h4>
                  <p className="text-gray-400">{t("open_to_projects")}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">⚡</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold">{t("quick_response")}</h4>
                  <p className="text-gray-400">{t("response_time")}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#112240] p-8 rounded-lg shadow-xl border border-gray-700">
            <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
              <div>
                <input
                  className="w-full px-4 py-3 bg-[#0a192f] border border-gray-600 rounded-lg text-gray-300 placeholder-gray-500 focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-colors"
                  placeholder={t("name")}
                  type="text"
                  name="from_name"
                  required
                />
              </div>
              
              <div>
                <input
                  className="w-full px-4 py-3 bg-[#0a192f] border border-gray-600 rounded-lg text-gray-300 placeholder-gray-500 focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-colors"
                  placeholder="Email"
                  type="email"
                  name="from_email"
                  required
                />
                <input
                  hidden
                  type="email"
                  name="to_email"
                  defaultValue="dsimonel@gmail.com"
                />
              </div>
              
              <div>
                <input
                  className="w-full px-4 py-3 bg-[#0a192f] border border-gray-600 rounded-lg text-gray-300 placeholder-gray-500 focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-colors"
                  placeholder={t("subject")}
                  type="text"
                  name="user_subject"
                  required
                />
              </div>
              
              <div>
                <textarea
                  className="w-full px-4 py-3 bg-[#0a192f] border border-gray-600 rounded-lg text-gray-300 placeholder-gray-500 focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-colors resize-none"
                  placeholder={t("message")}
                  name="message"
                  rows="6"
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-600 to-cyan-400 text-white font-semibold py-3 px-6 rounded-lg hover:from-pink-700 hover:to-cyan-500 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-pink-600/50"
              >
                {t("send")} ✈️
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;