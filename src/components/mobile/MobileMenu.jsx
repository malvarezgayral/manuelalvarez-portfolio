import { NavbarItemListMobile } from "./NavbarItemListMobile";

export const MobileMenu = ({ nav, handleClick, traducir, t}) => {
    return (
        <ul
            className={
                !nav
                    ? "hidden"
                    : "absolute top-0 left-0 w-full h-screen bg-[#0a192f] flex flex-col justify-center items-center"
            }
        >
            <NavbarItemListMobile handleClick={handleClick} to="home" />
            <NavbarItemListMobile handleClick={handleClick} to="about" />
            <NavbarItemListMobile handleClick={handleClick} to="skills" />
            <NavbarItemListMobile handleClick={handleClick} to="work" />
            <NavbarItemListMobile handleClick={handleClick} to="contact" />
            <li className="py-6 text-4xl">
                {" "}
                <button onClick={() => traducir()}>{t("language")}</button>
            </li>
        </ul>
    );
};