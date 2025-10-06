const Portfolio = () => {
  return (
    <div id="portfolio" className="tokyo_tm_section">
      <div className="container">
        <div className="tokyo_tm_portfolio">
          <div className="tokyo_tm_title">
            <h3>Portfolio</h3>
          </div>

          <div className="portfolio_filter">
            <ul>
              <li>
                <a href="#" className="current" data-filter="*">
                  All
                </a>
              </li>
              <li>
                <a href="#" data-filter=".vimeo">
                  Vimeo
                </a>
              </li>
              <li>
                <a href="#" data-filter=".youtube">
                  YouTube
                </a>
              </li>
              <li>
                <a href="#" data-filter=".soundcloud">
                  SoundCloud
                </a>
              </li>
              <li>
                <a href="#" data-filter=".image">
                  Image
                </a>
              </li>
            </ul>
          </div>

          <div className="list_wrapper">
            <ul className="portfolio_list gallery_zoom">
              <li className="vimeo">
                <div className="inner">
                  <div className="entry tokyo_tm_portfolio_animation_wrap">
                    <a
                      className="popup-vimeo"
                      href="https://vimeo.com/337293658"
                    >
                      <img src="img/thumbs/1-1.jpg" alt="vimeo" />
                      <div
                        className="main"
                        data-img-url="img/portfolio/1.jpg"
                        style={{
                          backgroundImage: 'url("img/portfolio/1.jpg")',
                        }}
                      ></div>
                    </a>
                  </div>
                </div>
              </li>

              <li className="youtube">
                <div className="inner">
                  <div className="entry tokyo_tm_portfolio_animation_wrap">
                    <a
                      className="popup-youtube"
                      href="https://www.youtube.com/watch?v=7e90gBu4pas"
                    >
                      <img src="img/thumbs/1-1.jpg" alt="youtube" />
                      <div
                        className="main"
                        data-img-url="img/portfolio/2.jpg"
                        style={{
                          backgroundImage: 'url("img/portfolio/2.jpg")',
                        }}
                      ></div>
                    </a>
                  </div>
                </div>
              </li>

              <li className="soundcloud">
                <div className="inner">
                  <div className="entry tokyo_tm_portfolio_animation_wrap">
                    <a
                      className="soundcloude_link mfp-iframe audio"
                      href="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/605743"
                    >
                      <img src="img/thumbs/1-1.jpg" alt="soundcloud" />
                      <div
                        className="main"
                        data-img-url="img/portfolio/3.jpg"
                        style={{
                          backgroundImage: 'url("img/portfolio/3.jpg")',
                        }}
                      ></div>
                    </a>
                  </div>
                </div>
              </li>

              <li className="image">
                <div className="inner">
                  <div className="entry tokyo_tm_portfolio_animation_wrap">
                    <a className="zoom" href="img/portfolio/4.jpg">
                      <img src="img/thumbs/1-1.jpg" alt="image" />
                      <div
                        className="main"
                        data-img-url="img/portfolio/4.jpg"
                        style={{
                          backgroundImage: 'url("img/portfolio/4.jpg")',
                        }}
                      ></div>
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
