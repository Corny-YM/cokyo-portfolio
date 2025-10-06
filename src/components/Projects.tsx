import { PROJECT_LIST } from "@/const/data";

const Projects = () => {
  return (
    <div id="projects" className="tokyo_tm_section">
      <div className="container">
        <div className="tokyo_tm_news">
          <div className="tokyo_tm_title">
            <h3>Latest Projects</h3>
          </div>

          <ul className="w-full grid sm:grid-cols-2 grid-cols-1 lg:gap-6 sm:gap-4 gap-2">
            {PROJECT_LIST.sort((a, b) => b.id - a.id).map(
              ({ id, title, link, year, description, tech, repo, image }) => (
                <li key={id}>
                  <div className="list_inner">
                    <div className="image">
                      {/* <img src="img/thumbs/4-3.jpg" alt={title} /> */}
                      <img
                        className="w-full h-auto aspect-video !object-contain !opacity-100"
                        src={image}
                        alt={title}
                        // style={{
                        //   backgroundImage: `url(${image})`,
                        // }}
                      />
                      <a
                        className="tokyo_tm_full_link"
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                      ></a>
                    </div>

                    {/* Project details */}
                    <div className="details">
                      <div className="extra">
                        <p>
                          <span>{year}</span>
                        </p>
                      </div>
                      <h3 className="title">
                        <a
                          className="hover:!text-[#4ecca3] transition-all"
                          rel="noopener noreferrer"
                          target="_blank"
                          href={link}
                        >
                          {title}
                        </a>
                      </h3>

                      <div className="descriptions">
                        <div className="pb-2 mb-2 border-b border-b-[#ffffff1a]">
                          {description}
                        </div>
                        <p>
                          <strong className="font-extrabold">
                            Tech stack:
                          </strong>{" "}
                          {tech.join(", ")}
                        </p>
                        {repo && (
                          <p>
                            <strong className="font-extrabold">
                              Repository:
                            </strong>{" "}
                            <a
                              href={repo}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {repo}
                            </a>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Projects;
