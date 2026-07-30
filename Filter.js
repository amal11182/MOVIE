import React from 'react';
import { Form, Row, Col } from 'react-bootstrap';

function Filter({ titleFilter, setTitleFilter, ratingFilter, setRatingFilter }) {
  return (
    <Row style={{ margin: '20px 0', maxWidth: '600px', marginInline: 'auto' }}>
      <Col>
        <Form.Group>
          <Form.Label>Filter by title</Form.Label>
          <Form.Control
            type="text"
            placeholder="Search title..."
            value={titleFilter}
            onChange={(e) => setTitleFilter(e.target.value)}
          />
        </Form.Group>
      </Col>
      <Col>
        <Form.Group>
          <Form.Label>Minimum rating</Form.Label>
          <Form.Control
            type="number"
            min="0"
            max="10"
            placeholder="e.g. 7"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
          />
        </Form.Group>
      </Col>
    </Row>
  );
}

export default Filter;
