import React from "react";

const Modal = ({ show, item, onClose }) => {
  if (!show || !item) {
    return null;
  }

  const thumbnail = item.cover_i
    ? `https://covers.openlibrary.org/b/id/${item.cover_i}-L.jpg`
    : "https://via.placeholder.com/200";

  return (
    <div className="overlay">
      <div className="overlay-inner">
        <button className="close" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        <div className="inner-box">
          <img src={thumbnail} alt={item.title} />
          <div className="info">
            <h1>{item.title}</h1>
            <h3>{item.author_name ? item.author_name.join(", ") : "Unknown Author"}</h3>
            <h3>{item.author_name}</h3>
            <h4>
              {/* {item.publisher } */}
              {item.publisher ? item.publisher[0] : "Unknown Publisher"}{" "}
              <span>{item.first_publish_year}</span>
            </h4>
            <br />
            {item.key && (
              <a href={`https://openlibrary.org${item.key}`} target="_blank"  rel="noreferrer" >
                <button>More</button>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;