import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

function AddMovie({ onAddMovie }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [posterURL, setPosterURL] = useState('');
  const [rating, setRating] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !rating) {
      alert('Please provide at least a title and a rating.');
      return;
    }

    const newMovie = {
      title,
      description,
      posterURL: posterURL || 'https://via.placeholder.com/300x260?text=No+Poster',
      rating: Number(rating)
    };

    onAddMovie(newMovie);

    // Réinitialise le formulaire
    setTitle('');
    setDescription('');
    setPosterURL('');
    setRating('');
  };

  return (
    <Form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '30px auto' }}>
      <h4>Add a New Movie</h4>
      <Row>
        <Col>
          <Form.Control
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mb-2"
          />
        </Col>
        <Col>
          <Form.Control
            type="number"
            placeholder="Rating (0-10)"
            min="0"
            max="10"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="mb-2"
          />
        </Col>
      </Row>
      <Form.Control
        type="text"
        placeholder="Poster URL"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
        className="mb-2"
      />
      <Form.Control
        as="textarea"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="mb-2"
      />
      <Button type="submit" variant="primary">Add Movie</Button>
    </Form>
  );
}

export default AddMovie;
