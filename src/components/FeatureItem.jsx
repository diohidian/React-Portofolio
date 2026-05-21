import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const FeatureItem = ({
    name, cover, summary, link
}) => {
    return (
         <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={cover} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          {summary}
        </Card.Text>
        <Button variant="primary" href={link}>Go somewhere</Button>
      </Card.Body>
    </Card>
    )
}

export default FeatureItem