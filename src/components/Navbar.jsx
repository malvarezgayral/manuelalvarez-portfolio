import React, { useState } from "react";
// import ScreenSize from "./ScreenSize";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import LocaleContext from "../LocaleContext";
import i18n from "../i18n";
//import academic from "../assets/Academic_CV_DS.pdf";
//import cv from "../assets/CV_DS.pdf";
import {
    FaBars,
    FaTimes,
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";
// import { HiOutlineMail } from "react-icons/hi";
import { BsFillPersonLinesFill } from "react-icons/bs";
//import { HiAcademicCap } from "react-icons/hi";
import Logo from "../assets/manuelprofile.png";
import { Link } from "react-scroll";
import { SocialIconListItem } from "./SociaIIconListItem";
import { Nav } from "react-bootstrap";
import { NavbarItemList } from "./screen/NavbarItemList";
import { NavbarItemListMobile } from "./mobile/NavbarItemListMobile";
import { MobileMenu } from "./mobile/MobileMenu";
import { ScreenMenu } from "./screen/ScreenMenu";

const Navbar = () => {
    const [nav, setNav] = useState(false);

    const handleClick = () => setNav(!nav);

    const { t } = useTranslation();
    const { locale } = useContext(LocaleContext);

    function changeLocale(l) {
        if (locale !== l) {
            i18n.changeLanguage(l);
        }
    }

    function traducir() {
        console.log("Cambiar l");
        locale === "en" ? changeLocale("es") : changeLocale("en");
    }

    return (
        <div className="fixed w-full h-[80px] flex justify-between items-center px-4 bg-[#0a192f] text-gray-300">
            <div>
                <img className="rounded-full" src={Logo} alt="Logo" style={{ width: "60px" }} />
            </div>
            {/* <ScreenSize /> */}
            {/* menu */}
            <ScreenMenu traducir={traducir} t={t} />

            {/* Hamburger */}
            <div onClick={handleClick} className="md:hidden z-10">
                {!nav ? <FaBars /> : <FaTimes />}
            </div>

            {/* Mobile menu */}
            <MobileMenu nav={nav} handleClick={handleClick} traducir={traducir} t={t} />

            {/* Social icons */}
            <div className="hidden lg:flex fixed flex-col top-[35%] left-2">
                <ul>
                    <SocialIconListItem href="https://www.linkedin.com/in/manuelalvarezgayral/" text="LinkedIn" icon={<FaLinkedin size={30} />} bgColour="bg-white" />
                    <SocialIconListItem href="https://github.com/malvarezgayral" text="Github" icon={<FaGithub size={30} />} bgColour="bg-[#333333]" />
                    <SocialIconListItem href="https://drive.google.com/file/d/1AUr5-s-e_8CjoAo5MvDWmIAKhzr8phGm/view?usp=sharing" text="Curriculum" icon={<BsFillPersonLinesFill size={30} />} bgColour="bg-white" />
                </ul>
            </div>
        </div>
    );
};

export default Navbar;