import React, { Suspense, useState } from "react";
import Loading from "./components/Loading";
//import Contact from "./components/Contact";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import Work from "./components/Work";
import i18n from "./i18n";
import LocaleContext from "./LocaleContext";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [locale, setLocale] = useState(i18n.language);
  i18n.on("languageChanged", (lng) => setLocale(i18n.language));

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <Suspense fallback={<Loading />}>
      <Navbar />
        <div className="flex flex-col min-h-screen bg-[#0a192f]">
          <div className="flex-1 space-y-20 py-20">
            <Home />
            <About />
            <Skills />
            <Work />
            <Contact />
          </div>
          <Footer />
        </div>
      </Suspense>
    </LocaleContext.Provider>
  );
}

export default App
