import { ICONS, INFORMATION, SOCIAL_MEDIA } from "@/const/data";

const Header = () => {
  return (
    <div className="leftpart">
      <div className="leftpart_inner">
        <div className="logo">
          <a href="#">
            <ICONS.LogoIcon
              className="max-w-full h-auto"
              width={396}
              height={174}
            />
            {/* <img src="/icons/logo.svg" alt="logo" /> */}
          </a>
        </div>
        <div className="menu">
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            {/* <li>
              <a href="#portfolio">Portfolio</a>
            </li> */}
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
        <div className="copyright">
          <p>
            © {new Date().getFullYear()} All rights reserved
            <br />
            Created by{" "}
            <a href={SOCIAL_MEDIA.github.url} target="_blank">
              {INFORMATION.nickname}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;
