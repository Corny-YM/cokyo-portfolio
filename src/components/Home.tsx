import { IMAGES, INFORMATION, LIST_SOCIAL_MEDIA } from "@/const/data";

const Home = () => {
  return (
    <div id="home" className="tokyo_tm_section active">
      <div className="container">
        <div className="tokyo_tm_home">
          <div className="home_content">
            <div className="avatar">
              <div
                className="image avatar_img"
                data-img-url={IMAGES.PortfolioImg01}
                style={{ backgroundImage: `url(${IMAGES.PortfolioImg01})` }}
              ></div>
            </div>

            <div className="details">
              <h3 className="name">{INFORMATION.name}</h3>
              <p className="job">{INFORMATION.job}</p>

              <div className="social mb-[16px]">
                <ul>
                  {LIST_SOCIAL_MEDIA.map(({ id, url, Icon }) => (
                    <li key={id}>
                      <a id={id} href={url} target="_blank">
                        <Icon width={24} height={24} />
                      </a>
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

export default Home;
