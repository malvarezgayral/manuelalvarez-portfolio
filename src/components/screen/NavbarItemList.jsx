import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";

export const NavbarItemList = ({ to }) => {
    const { t } = useTranslation();

    return (
        <li>
            <Link className="cursor-pointer" to={to} smooth={true} duration={500}>
                {t(to)}
            </Link>
        </li>
    )
}