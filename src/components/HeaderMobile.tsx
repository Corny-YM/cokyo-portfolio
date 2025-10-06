import { ICONS } from "@/const/data";

const HeaderMobile = () => {
  return (
    <div className="tokyo_tm_mobile_menu">
      <div className="menu_inner">
        <div className="logo">
          <ICONS.LogoIcon width={68} height={30} />
        </div>
        <div className="menu">
          <ul className="flex items-center">
            <li>
              <a href="#home">
                <img className="svg" src="/icons/home-run.svg" alt="" />
              </a>
            </li>
            <li>
              <a href="#about">
                <img className="svg" src="/icons/avatar.svg" alt="" />
              </a>
            </li>
            <li>
              <a href="#projects">
                <img className="svg" src="/icons/paper.svg" alt="" />
              </a>
            </li>
            <li>
              <a href="#contact">
                <img className="svg" src="/icons/mail.svg" alt="" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HeaderMobile;
