import React from 'react';
import { Card } from 'react-bootstrap';

function MovieCard({ title, description, posterURL, rating }) {
  return (
    <Card style={{ width: '18rem', margin: '15px' }} className="shadow">
      <Card.Img
        variant="top"
        src={posterURL}
        style={{ height: '260px', objectFit: 'cover' }}
      />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Card.Text>
          <strong>⭐ Rating:</strong> {rating}/10
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
