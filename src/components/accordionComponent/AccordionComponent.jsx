import React from "react";
import { Accordion } from "react-bootstrap";

export default function AccordionComponent({ categories }) {
  return (
    <Accordion defaultActiveKey="0">
      <Accordion.Item eventKey="0">
        <Accordion.Header>Categories</Accordion.Header>
        <Accordion.Body>
          <div className="flex flex-col gap-3">
            {categories?.map((cat) => (
              <div className="flex items-center justify-between" key={cat.categoryId}>
                <div className="flex gap-3 items-center">
                  <input type="checkbox" />
                  <label htmlFor="">{cat.name}</label>
                </div>
                <p className="m-0">({cat.books.length})</p>
              </div>
            ))}
          </div>
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey="1">
        <Accordion.Header>Publisher</Accordion.Header>
        <Accordion.Body>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex gap-3 items-center">
                <input type="checkbox" />
                <label htmlFor="">Ahmed Fawzy</label>
              </div>
              <p className="m-0">(10)</p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex gap-3 items-center">
                <input type="checkbox" />
                <label htmlFor="">Amar Tarek</label>
              </div>
              <p className="m-0">(20)</p>
            </div>
          </div>
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
  );
}
