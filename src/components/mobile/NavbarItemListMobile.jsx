import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";

export const NavbarItemListMobile = ({ handleClick, to }) => {
    const { t } = useTranslation();

    return (
        <li className="py-6 text-4xl">
            <Link className="cursor-pointer" onClick={handleClick} to={to} smooth={true} duration={500}>
                {t(to)}
            </Link>
        </li>
    )
}