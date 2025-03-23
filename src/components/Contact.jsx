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
    <div name="contact" className="w-full bg-[#0a192f] text-gray-300">
      {/* <div className="flex flex-col justify-center items-center w-full h-screen"> */}
      <div className="p-4 flex flex-col justify-center w-full">
        <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-1">
          <div>
            <div className="sm:w-full md:w-10/12 md:left-20">
              <h1>
              {t("cont")}
              </h1>
              <p>{t("interest")}</p>
              <div>
                <form ref={formRef} onSubmit={sendEmail}>
                  <ul>
                    <li>
                      <input
                        placeholder={t("name")}
                        type="text"
                        name="from_name"
                        required
                      />
                    </li>
                    <li>
                      <input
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
                    </li>
                    <li>
                      <input
                        placeholder={t("subject")}
                        type="text"
                        name="user_subject"
                        required
                      />
                    </li>
                    <li>
                      <textarea
                        placeholder={t("message")}
                        name="message"
                        required
                      ></textarea>
                    </li>
                    <li>
                      <input
                        type="submit"
                        value={t("send")}
                      />
                    </li>
                  </ul>
                </form>
              </div>
            </div>
          </div>
          {/* <div>
            <MapContainer center={[-38.116362, -57.602241]} zoom={13}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[-38.116362, -57.602241]}>
                <Popup>{t("headquarters")}</Popup>
              </Marker>
            </MapContainer>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Contact;