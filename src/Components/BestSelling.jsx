import React, { useEffect, useState } from 'react'

import ProductCard from './ProductCard';
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify';



export default function BestSelling() {
  const [products, setProducts] = useState([]);


useEffect(() => {
  axios.get('https://wscubetech.co/ecommerce-api/products.php?limit=12')
  .then((result) => {
 // console.log(result.data.products);
  setProducts(result.data.data)

})
.catch(() => {
toast.error("sth is wrong")
});

},[]);



  return (

    <>

      <div className='container-fluid'>
        <div className='container'>
          <div className='row text-center'>
            <h1>Best selling Products</h1>
          </div>
          <div className='row'>
            {
              products.map((items, index) => {
                return (
                  <ProductCard key={index} items={items} type="1"/>
                )

              })
            }





          </div>
        </div>
      </div>
    </>
  )
}
