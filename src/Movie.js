import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

const Movie = ({
  el = {
    name: "",
    description: "",
    image: "",
    rating: "",
  },
}) => {
  return (
    <div>
      <Card style={{ width: "18rem" }}>
        <Card.Img
          variant="top"
          src={el.imageUrl}
          width="300px"
          Height="300px"
        />
        <Card.Body>
          <Card.Title>{el.title}</Card.Title>
          <Card.Text>{el.description} :</Card.Text>
          <Card.Text>{el.rating} :</Card.Text>
          <Button variant="primary">Go somewhere</Button>
        </Card.Body>
      </Card>{" "}
    </div>
  );
};

export default Movie;
