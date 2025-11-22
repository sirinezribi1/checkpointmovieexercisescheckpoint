import React, { useRef } from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const Filter = ({ setTitle, setRating }) => {
  const chercherTitleRef = useRef();
  const chercherNumberRef = useRef();

  const searchFilm = () => {
    const title = chercherTitleRef.current.value.trim();
    const rating = Number(chercherNumberRef.current.value.trim());
    setTitle(title);
    setRating(rating);
  };

  return (
    <div>
      <Form
        inline
        style={{
          display: "flex",
          justifyContent: "center",
          padding: 20,
          margin: 20,
        }}
      >
        <Row>
          <Col xs="auto">
            <Form.Control
              type="text"
              placeholder="Search by name"
              className=" mr-sm-2"
              ref={chercherTitleRef}
              onInput={searchFilm}
            />
          </Col>
        </Row>
        <Row>
          <Col xs="auto">
            <Form.Control
              type="number"
              placeholder="Search by rating"
              className=" mr-sm-2"
              ref={chercherNumberRef}
              onInput={searchFilm}
            />
          </Col>
          <Col xs="auto">
            <Button onClick={() => searchFilm()} type="submit">
              Submit
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default Filter;
