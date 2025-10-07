import {
  FILES,
  IMAGES,
  INFORMATION,
  INFORMATION_LIST,
  SOCIAL_MEDIA,
} from "@/const/data";

const About = () => {
  return (
    <div id="about" className="tokyo_tm_section">
      <div className="container">
        <div className="tokyo_tm_about">
          <div className="about_image">
            <img
              className="w-full max-w-full h-auto aspect-[2/1] !opacity-100 object-cover object-center"
              src={IMAGES.BannerAboutUsImg}
            />
          </div>
          <div className="description">
            <h3 className="name">
              {INFORMATION.name} - <span>{INFORMATION.role}</span>
            </h3>
            <div className="description_inner">
              <div className="left">
                <p>{INFORMATION.description}</p>

                <div className="tokyo_tm_button">
                  <a href={FILES.ResumePDF} rel="noreferrer" target="_blank">
                    View Resume
                  </a>
                </div>
                {/* <div className="tokyo_tm_button">
                  <a href={SOCIAL_MEDIA.github.url} target="_blank">
                    Learn More
                  </a>
                </div> */}
              </div>
              <div className="right">
                <ul>
                  {INFORMATION_LIST.map((item, index) => (
                    <li key={index}>
                      <p>
                        <span>{item.label}:</span>{" "}
                        {item.type === "email" ? (
                          <a href={`mailto:${item.value}`}>{item.value}</a>
                        ) : item.type === "phone" ? (
                          <a href={`tel:${item.value.replace(/\s/g, "")}`}>
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
