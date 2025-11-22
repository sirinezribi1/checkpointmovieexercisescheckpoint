import { useRef, useState } from "react";
import { Form } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

function AddMovie({ setData, data }) {
  const titleRef = useRef();
  const descriptionRef = useRef();
  const ratingRef = useRef();
  const imageUrlRef = useRef();
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleAddMovie = () => {
    const title = titleRef.current.value.trim();
    const description = descriptionRef.current.value.trim();
    const rating = ratingRef.current.value.trim();
    const imageUrl = imageUrlRef.current.value.trim();
    if (!title || !description || !rating || !imageUrl) {
      alert("Remplir tous les champs");
      return;
    }
    const newMovie = {
      title,
      description,
      rating,
      imageUrl,
    };
    setData([...data, newMovie]);
  };

  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        Add new movie
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add new movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Label>title</Form.Label>
            <Form.Control
              required
              type="text"
              placeholder="title"
              ref={titleRef}
            />
            <Form.Label>description</Form.Label>
            <Form.Control
              required
              type="text"
              placeholder="description"
              ref={descriptionRef}
            />
            <Form.Label>rating</Form.Label>
            <Form.Control
              required
              type="number"
              placeholder="rating"
              ref={ratingRef}
            />
            <Form.Label>imageUrl</Form.Label>
            <Form.Control
              required
              type="text"
              placeholder="link image"
              ref={imageUrlRef}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              handleAddMovie();
              handleClose();
            }}
          >
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AddMovie;
