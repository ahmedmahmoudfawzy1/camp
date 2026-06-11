import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function BookDetails() {
  const { id } = useParams();

  const [bookDetails, setBookDetails] = useState({});

  console.log(bookDetails.data);
  useEffect(() => {
    fetch(`https://api.codingarabic.online/api/books/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBookDetails(data);
      });
  }, [id]);

  return <div>BookDetails</div>;
}
