import React from "react";
import { Link } from "react-router";

export default function BooksSection({ books }) {
  console.log(books);
  return (
    <div className="grid grid-cols-12 gap-3">
      {books?.map((book) => (
        <div className="col-span-12 lg:col-span-6" key={book.id}>
          <div className="p-3 rounded-xl shadow ">
            <div className="h-80 relative ">
              <img src={book.image} alt={book.title} className="w-100 h-100 object-cever object-center" />
              <p className="absolute top-2 left-2 bg-black text-white p-2 rounded-lg ">{book.category}</p>
            </div>
            <div>
              <h2>{book.title}</h2>
              <p className="line-clamp-3">{book.description}</p>
              <p>{book.price}</p>
            </div>
            <div className="flex gap-2">
              <button className="btn btn-primary w-100">Add To Cart </button>
              <Link to={`/book-details/${book.id}`}>
                <button className="btn btn-secondary ">SHOW</button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
