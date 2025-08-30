import { useState } from "react";

const WorkItem = (props) => {
    const { imgLink, workType, workDesc, firstButton, secondButton, href1, href2 } = props;
    const [bgImage, setBgImage] = useState(`url(${imgLink})`);


    console.log(imgLink)

    return (
        <div
            style={{ backgroundImage: bgImage }}
            className={`shadow-lg shadow-[#040c16] group container rounded-md flex justify-center items-center mx-auto content-div 
        md:h-96 sm:h-10 w-full bg-cover`} 
        onMouseMove={(e) => {
                setBgImage("none")
            }}
            onMouseLeave={() => {
                setBgImage(`url(${imgLink})`)
            }}
        >
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-2xl font-bold text-orange-700 text-center pt-5">
                    {workType}
                </div>
                <p className="mt-1 pl-12 pr-8 text-sm font-bold text-orange-700 h-32">
                    {workDesc}
                </p>
                <div className="mb-0 text-center">
                    <a
                        href={href1}
                        target="_blank"
                        rel="noreferrer"
                        className={href1 === "#" ? "isDisabled" : ""}
                    >
                        <button className="text-center rounded-lg px-4 py-3 m-2 bg-amber-200 text-green-800 font-bold text-lg">
                            {firstButton}
                        </button>
                    </a>
                    <a
                        href={href2}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <button className="text-center rounded-lg px-4 py-3 m-2 bg-amber-200 text-green-800 font-bold text-lg">
                            {secondButton}
                        </button>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default WorkItem;