import React, { useState } from "react";
import Modal from "./Modal";

const Card = ({ book }) => {
  const [show, setShow] = useState(false);
  const [bookItem, setItem] = useState(null);

  return (
    <>
      {book.map((item, index) => {
    
        const thumbnail = item.cover_i
          ? `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`
          : "https://via.placeholder.com/150";

        return (
          <div
            className="card"
            key={index}
            onClick={() => {
              setShow(true);
              setItem(item);
            }}
          >
            <img src={thumbnail} alt={item.title} />
            <div className="bottom">
              <h3 className="title">{item.title}</h3>
              <p className="author">
                {item.author_name ? item.author_name.join(", ") : "Unknown Author"} 
              </p>
              <span>{item.first_publish_year}</span>
            </div>
          </div>
        );
      })}
      {show && (
        <Modal show={show} item={bookItem} onClose={() => setShow(false)} />
      )}
    </>
  );
};

export default Card;