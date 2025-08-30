import { NavbarItemList } from "./NavbarItemList"

export const ScreenMenu = ({ traducir, t }) => {
    return (
        <ul className="w-2/3 flex justify-end items-center gap-6 max-md:hidden">
            <NavbarItemList to="home" />
            <NavbarItemList to="about" />
            <NavbarItemList to="skills" />
            <NavbarItemList to="work" />
            <NavbarItemList to="contact" />
            <button
                className="navButton bg-green-600! font-semibold rounded-lg w-[45px] h-[40px] flex justify-center items-center"
                onClick={() => traducir()}
            >
                &nbsp;{t("language")}&nbsp;
            </button>
        </ul>
    )
}