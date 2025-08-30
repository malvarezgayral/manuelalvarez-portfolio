export const SocialIconListItem = ({ href, text, icon, bgColour }) => {
    return (
        <li className={`w-[160px] h-[60px] flex justify-between items-center p-2 ml-[-100px] hover:ml-[2px] duration-1100 ${bgColour} hover:opacity-65 rounded-br-2xl`}>
            <a
                className="flex justify-between items-center w-full text-white"
                href={href}
                target="_blank"
                rel="noreferrer"
            >
                {text} {icon}
            </a>
        </li>
    );
}