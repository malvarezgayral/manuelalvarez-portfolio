import React, { Suspense, useState } from "react";
import Loading from "./components/Loading";
/* import About from "./components/About";
import Contact from "./components/Contact"; */
import Home from "./components/Home";
/* import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import Work from "./components/Work-exp"; */
import i18n from "./i18n";
import LocaleContext from "./LocaleContext";

function App() {
  const [locale, setLocale] = useState(i18n.language);
  i18n.on("languageChanged", (lng) => setLocale(i18n.language));

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <Suspense fallback={<Loading />}>
        <div>
          {/* <Navbar /> */}
          <Home />
          {/* <About />
          <Skills />
          <Work />
          <Contact /> */}
        </div>
      </Suspense>
    </LocaleContext.Provider>
  );

  /* return (
    <>
      <div className="hidden lg:flex fixed flex-col top-[35%] left-0">
        <ul>
          <li className="w-[160px] h-[60px] flex justify-between items-center ml-[-100px] hover:ml-[-10px] duration-300 bg-blue-600">
            <a
              className="flex justify-between items-center w-full text-gray-300"
              href="https://www.linkedin.com/in/daniel-simonelli-522709109/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <FaLinkedin size={30} />
            </a>
          </li>
          <li className="w-[160px] h-[60px] flex justify-between items-center ml-[-100px] hover:ml-[-10px] duration-300 bg-[#333333]">
            <a
              className="flex justify-between items-center w-full text-gray-300"
              href="https://github.com/dsimonel"
              target="_blank"
              rel="noreferrer"
            >
              Github <FaGithub size={30} />
            </a>
          </li>
          
           <li className="w-[160px] h-[60px] flex justify-between items-center ml-[-100px] hover:ml-[-10px] duration-300 bg-[#38356e]">
            <a
              className="flex justify-between items-center w-full text-gray-300"
              href={cv}
              rel="noreferrer"
              target="_blank"
            >
              {"Curriculum"} <BsFillPersonLinesFill size={30} />
            </a>
          </li>
        </ul>
      </div>
    </>
  ) */
}

export default App
