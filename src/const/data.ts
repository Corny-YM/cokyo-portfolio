import PortfolioImg01 from "@/assets/imgs/portfolio/1.jpg";
import PortfolioImg02 from "@/assets/imgs/portfolio/2.jpg";
import PortfolioImg03 from "@/assets/imgs/portfolio/3.jpg";
import PortfolioImg04 from "@/assets/imgs/portfolio/4.jpg";
import PortfolioImg05 from "@/assets/imgs/portfolio/5.jpg";
import PortfolioImg06 from "@/assets/imgs/portfolio/6.jpg";
import PortfolioImg07 from "@/assets/imgs/portfolio/7.jpg";
import PortfolioImg08 from "@/assets/imgs/portfolio/8.jpg";
import PortfolioImg09 from "@/assets/imgs/portfolio/9.jpg";
import BannerAboutUsImg from "@/assets/imgs/banner-about.jpg";
import CornyChatProjectImg from "@/assets/imgs/projects/corny_chat.jpg";
import AecomProjectImg from "@/assets/imgs/projects/aecom.png";
import DoghomeProjectImg from "@/assets/imgs/projects/doghome.png";
import J2wineProjectImg from "@/assets/imgs/projects/j2wine.png";
import ResumePDF from "@/assets/cv.pdf";

import GithubIcon from "@/assets/icons/logo-github.svg?react";
import FacebookIcon from "@/assets/icons/logo-facebook.svg?react";
import InstagramIcon from "@/assets/icons/logo-instagram.svg?react";
import YoutubeIcon from "@/assets/icons/logo-youtube.svg?react";
import LogoIcon from "@/assets/icons/logo.svg?react";

export const FILES = {
  ResumePDF,
};

export const IMAGES = {
  PortfolioImg01,
  PortfolioImg02,
  PortfolioImg03,
  PortfolioImg04,
  PortfolioImg05,
  PortfolioImg06,
  PortfolioImg07,
  PortfolioImg08,
  PortfolioImg09,
  BannerAboutUsImg,
};

export const ICONS = {
  LogoIcon,
};

export const INFORMATION = {
  nickname: "Corny",
  name: "Thế Anh",
  job: "A passionate web developer who blends technical precision with creativity, continuously learning to build seamless and user-focused digital experiences.",
  description:
    "As a web developer with a solid foundation in website development and experience participating in various real-world projects. Always proactive in learning, meticulous at work, and capable of solving technical problems with flexibility. Open-minded, eager to learn from colleagues, and consistently prioritizing user experience throughout the product development process.",
  role: "Frontend Developer",
};

function calculateAge(birthdate: string) {
  const [day, month, year] = birthdate.split(".").map(Number);
  const birth = new Date(year, month - 1, day);
  const today = new Date();

  let age = today.getFullYear() - birth.getFullYear();
  const hasHadBirthdayThisYear =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() &&
      today.getDate() >= birth.getDate());
  if (!hasHadBirthdayThisYear) age--;

  return age;
}

const birthday = "15.08.2002";

export const INFORMATION_LIST = [
  { label: "Birthday", value: birthday },
  { label: "Age", value: String(calculateAge(birthday)) },
  { label: "Address", value: "Hoài Đức, Hà Nội" },
  { label: "Email", value: "vietcong1508@gmail.com", type: "email" },
  { label: "Phone", value: "0862551396", type: "phone" },
  { label: "Study", value: "East Asia University of Technology" },
];

export const SOCIAL_MEDIA = {
  github: {
    url: "https://github.com/Corny-YM",
    Icon: GithubIcon,
  },
  facebook: {
    url: "https://www.facebook.com/corny1508/",
    Icon: FacebookIcon,
  },
  instagram: {
    url: "https://www.instagram.com/corny_1508/",
    Icon: InstagramIcon,
  },
  youtube: {
    url: "https://www.youtube.com/@themichael3862",
    Icon: YoutubeIcon,
  },
};

export const LIST_SOCIAL_MEDIA = Object.entries(SOCIAL_MEDIA).map(
  ([key, value]) => {
    return { id: key, ...value };
  }
);

// constants/projects.ts
export const PROJECT_LIST = [
  {
    id: 1,
    title: "Corny Chat App",
    year: "2022 - 2023",
    description:
      "A real-time chat application that supports image and file sharing, message reactions, password changes, group chat, and editable group information.",
    repo: "https://github.com/Corny-YM/corny-chat-app",
    link: "https://corny-chat-app.netlify.app/",
    tech: ["ReactJS", "Tailwind", "Firebase", "Redux"],
    image: CornyChatProjectImg,
  },
  {
    id: 2,
    title: "AecomTech",
    year: "2023 - 2024",
    description:
      "A company website introducing AecomTech – a software solution provider specializing in system analysis, design, and custom software development based on client requirements.",
    link: "https://aecomtech.vn/",
    tech: ["Astro", "Laravel"],
    image: AecomProjectImg,
  },
  {
    id: 3,
    title: "Dogs Home",
    year: "2024",
    description:
      "An informational website for The Lost Dogs’ Home Vet Hospital – a reputable non-profit veterinary hospital based in Melbourne, Australia.",
    link: "https://vet.dogshome.com/",
    tech: ["NextJS", "Tailwind", "Strapi"],
    image: DoghomeProjectImg,
  },
  {
    id: 4,
    title: "Tasgo",
    year: "2024 - 2025",
    description:
      "A full e-commerce platform specializing in premium wines and luxury products, built to provide a seamless and elegant shopping experience.",
    link: "https://j2wine.com/",
    tech: ["Laravel", "NextJS", "Elastic Search"],
    image: J2wineProjectImg,
  },
];
