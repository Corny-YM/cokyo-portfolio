// import Portfolio from "./components/Portfolio";
import { useTokyo } from "./hooks/useTokyo";
import About from "./components/About";
import Contact from "./components/Contact";
import Header from "./components/Header";
import HeaderMobile from "./components/HeaderMobile";
import Home from "./components/Home";
import Modal from "./components/Modal";
import Projects from "./components/Projects";

const App = () => {
  useTokyo();

  return (
    <>
      {/* PRELOADER */}
      <div id="preloader">
        <div className="loader_line"></div>
      </div>

      <div
        className="tokyo_tm_all_wrap"
        data-magic-cursor=""
        data-color="white"
      >
        <HeaderMobile />
        <Header />
        <div className="rightpart">
          <div className="rightpart_in">
            <Home />
            <About />
            {/* <Portfolio /> */}
            <Projects />
            <Contact />
          </div>
        </div>

        {/* CURSOR */}
        <div className="mouse-cursor cursor-outer"></div>
        <div className="mouse-cursor cursor-inner"></div>

        <Modal />
      </div>
    </>
  );
};

export default App;
