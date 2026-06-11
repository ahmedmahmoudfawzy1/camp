import { useQuery } from "@tanstack/react-query";
import AccordionComponent from "../../components/accordionComponent/AccordionComponent";
import BooksSection from "../../components/booksSection/BooksSection";
import { useBooks } from "../../hooks/useBooks";
import { useCategories } from "../../hooks/useCategories";

export default function Shop() {
  const { allCategories } = useCategories();
  const categories = allCategories?.data;

  const { data, isLoading, isError } = useBooks();
  const books = data?.data;

  return (
    <section className="px-5 lg:px-8 my-10">
      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-12 md:col-span-6 lg:col-span-3  h-screen">
          <AccordionComponent categories={categories} />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-9  min-h-screen">
          <BooksSection books={books} />
        </div>
      </div>
    </section>
  );
}
