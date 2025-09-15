import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import image from '../assets/images/shirt.webp'

export default function ProductCard({items, type}) {
  return (
    <>
       <div className={type ==1? 'col-md-3' : 'col-md-4'}>
        <Card>
      <Card.Img variant="top" src={items.image} />
      <Card.Body className='text-center'>
        <Card.Title>{items.name}</Card.Title>
        <h3>Rs.{items.price}</h3>
        <Card.Text>
          {items.description}
        </Card.Text>
        <Button variant="primary">add to card</Button>
      </Card.Body>
    </Card>
 </div>
    </>
  )
}
