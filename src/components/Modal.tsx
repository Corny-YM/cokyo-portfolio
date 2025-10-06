const Modal = () => {
  return (
    <div className="tokyo_tm_modalbox">
      <div className="box_inner">
        <div className="close">
          <a href="#">
            <i className="icon-cancel"></i>
          </a>
        </div>
        <div className="description_wrap">
          <div className="popup_details">
            <div className="top_image">
              <img src="img/thumbs/4-2.jpg" alt="modal" />
              <div
                className="main"
                data-img-url="img/news/1.jpg"
                style={{ backgroundImage: 'url("img/news/1.jpg")' }}
              ></div>
            </div>
            <div className="news_main_title">
              <h3>Modal Title Here</h3>
              <span>
                By <a href="#">John Doe</a>
              </span>
              <span className="date">05 April 2025</span>
            </div>
            <div className="main_content">
              <div className="descriptions">
                <p>
                  This modal shows detailed content for portfolio or news
                  entries. You can dynamically load content into this area with
                  JavaScript.
                </p>
                <p>
                  The structure supports images, videos, or any custom HTML
                  content.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
