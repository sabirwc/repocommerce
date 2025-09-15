
import Header from './Header'
import React, { useEffect, useState } from 'react'

import ProductCard from './ProductCard';
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify';


export default function ProductListing() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [filterCategories, setfilterCategories] = useState([])

    const [brands, setBrands] = useState([]);
     const [filterBrands, setfilterBrands] = useState([])

     const [priceFrom, setPriceFrom] = useState('')
      const [priceTo, setPriceTo] = useState('')
      const [sorting, setSorting] = useState('')

      const [discountFrom, setDiscountFrom] = useState('')
       const [discountTo, setDiscountTo] = useState('');

       const [rating, setRating] = useState('');


useEffect(() => {
 // axios.get('https://wscubetech.co/ecommerce-api/products.php?limit=12&categories=furniture ,home-decoration')
 axios.get('https://wscubetech.co/ecommerce-api/products.php', {
  params : {
    page : 1,
    limit : 24,
    rating : rating,
    sorting : sorting,
    price_from :priceFrom,
    price_to : priceTo,
    discount_from : discountFrom, 
     discount_to : discountTo, 
    categories : filterCategories.toString(),
    brands : filterBrands.toString()
    
  }
 })
  .then((result) => {
 // console.log(result.data.products);
  setProducts(result.data.data)

})
.catch(() => {
toast.error("Something went wrong !",{

})
});

},[filterCategories,filterBrands, priceFrom, sorting]);

useEffect(() => {
axios.get('https://wscubetech.co/ecommerce-api/categories.php')
.then((result) => {
  setCategories(result.data.data)

})
.catch(() => {
  toast.error('Something went wrong !');
})
}, []);

const filterCategory = (slug) => {
  
if (filterCategories.includes(slug)) {
    const data = filterCategories.filter((v) => {
      if (v != slug) {
        return v;
    }
      
     })
      setfilterCategories(data)
    console.log(data);
} 
 else {
  setfilterCategories(data)
    console.log(data);
    const data = [...filterCategories, slug];

  }
  
} 

 

useEffect(() => {
axios.get('https://wscubetech.co/ecommerce-api/brands.php')
.then((result) => {
  setBrands(result.data.data)

})
.catch(() => {
  toast.error('Something went wrong !');
})
}, []);


const filterBrand = (slug) => {
  
if (filterBrands.includes(slug)) {
    const data = filterBrands.filter((v) => {
      if (v != slug) {
        return v;
    }
      
     })
      setfilterBrands(data)
    console.log(data);
} 
 else {
  setfilterBrands(data)
    console.log(data);
    const data = [...filterBrands, slug];

  }
  
} 

const priceFilter = (from, to) => {
  setPriceFrom(from)
  setPriceTo(to)
  console.log(from)
  console.log(to)

}
const filterSorting = (sort) => {
  setSorting(sort);

}
const discountFilter = (from, to) => {
  setDiscountFrom(from)
  setDiscountTo(to);
}

const ratingFilter = (rate) => {
  setRating(rate);
}

  return (
    <>
      <Header/>
      <div class="overlay d-none" ></div>
<div class="search-section">
  <div class="container-fluid container-xl">
    <div class="row main-content ml-md-0">
      <div class="sidebar col-md-3 px-0">
        <h1 class="border-bottom filter-header d-flex d-md-none p-3 mb-0 align-items-center">
          <span class="mr-2 filter-close-btn">
              X
          </span>
          Filters
          <span class="ml-auto text-uppercase">Reset Filters</span>
        </h1>
        <div class="sidebar__inner ">
          <div class="filter-body">
            <div>
              <h2 class="border-bottom filter-title">All Categories</h2>
              <div class="mb-30 filter-options">
                {   
                categories.map((v,i) => {
                  return (  
                  <div class="custom-control custom-checkbox mb-3" key={i} >
                  <input type="checkbox" class="custom-control-input me-2"  onClick={() => filterCategory(v.slug)} id={v.id} />
                  <label class="custom-control-label" for={v.id}>{v.name}</label>
                </div>
                  )

                })
              }
                
               
              </div>
             { /* <!--seating option end-->*/}
              <h2 class="border-bottom filter-title">All brands</h2>
              <div class="mb-30 filter-options">
                {   
                brands.map((v,i) => {
                  return (  
                  <div class="custom-control custom-checkbox mb-3" key={i} >
                  <input type="checkbox" class="custom-control-input me-2" onClick={() => filterBrand(v.slug)} id={v.slug} />
                  <label class="custom-control-label" for={v.slug}>{v.name}</label>
                </div>
                  )

                })
              }
                
               </div>


              

             {/*   <!-- cusine filters end -->*/}
             { /* <h2 class="font-xbold body-font border-bottom filter-title">Price Range</h2>
              <div class="mb-3 theme-clr xs2-font d-flex justify-content-between">
                <span id="slider-range-value1">$100</span>
                <span id="slider-range-value2">$10,000</span>
              </div>
              <div class="mb-30 filter-options">
                <div>
                  <div id="slider-range">
                    <form>
                      <div class="form-group">
                        <input type="range" class="form-control-range" id=""/>
                      </div>
                    </form>
                  </div>
                </div>
              </div> */}
              <h2 class="border-bottom filter-title">Services</h2>
              <div class="mb-3 filter-options" id="services-options">
                <div class="custom-control custom-checkbox mb-3">
                  <input type="radio" name='price' class="custom-control-input" onClick={() => priceFilter(0,250)} id="Breakfast" />
                  <label class="custom-control-label" for="Breakfast">Rs.0 - Rs.250</label>
                </div>
                <div class="custom-control custom-checkbox mb-3">
                  <input type="radio" name='price' class="custom-control-input" onClick={() => priceFilter(251,500)} id="Lunch"/>
                  <label class="custom-control-label" for="Lunch">Rs.251-Rs.500</label>
                </div>
                <div class="custom-control custom-checkbox mb-3">
                 <input type="radio" name='price' class="custom-control-input" onClick={() => priceFilter(500,750)} id="Donner"/>
                  <label class="custom-control-label" for="Donner">Rs.5001-Rs.750</label>
                </div>
                <div class="custom-control custom-checkbox mb-3">
                  <input type="radio" name='price' class="custom-control-input" onClick={() => priceFilter(750,1000)} id="Cafe"/>
                  <label class="custom-control-label" for="Cafe">Rs.750-Rs.1000</label>
                </div>
                <div class="custom-control custom-checkbox mb-3">
                  <input type="radio" name='price' class="custom-control-input" onClick={() => priceFilter(1000,'')} id="Brunch"/>
                  <label class="custom-control-label" for="Brunch">Rs.1000-above</label>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="content col-md-9">
        <div class="d-flex justify-content-between border-bottom align-items-center">
          <h2 class="title">Products</h2>
          <div class="filters-actions">
            <div>
              <button class="btn filter-btn d-md-none"><svg xmlns="http://www.w3.org/2000/svg" class="mr-2" height="24px" viewBox="0 0 24 24" width="24px" fill="#000000"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z"/></svg>
     Filter</button>
            </div>
            <div class="d-flex align-items-center">

        <div class="btn-group">
  <button type="button" class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
   sorted by
  </button>
  <ul class="dropdown-menu dropdown-menu-end">
    <li><button class="dropdown-item" type="button" onClick={() => filterSorting(1)}>ASC by name (A-Z)</button></li>
    <li><button class="dropdown-item" type="button" onClick={() => filterSorting(2)}>DESC by name (Z-A)</button></li>
    <li><button class="dropdown-item" type="button"  onClick={() => filterSorting(3)}>ASC by price (Low to High)</button></li>
      <li><button class="dropdown-item" type="button"  onClick={() => filterSorting(4)}>ASC by price (High to Low)</button></li>
      <li><button class="dropdown-item" type="button"  onClick={() => filterSorting(5)}>ASC by discountedPrice (Low to High)</button></li>
      <li><button class="dropdown-item" type="button"  onClick={() => filterSorting(6)}>DESC by discountedPrice(High to Low)</button></li>
            <li><button class="dropdown-item" type="button"  onClick={() => filterSorting(6)}>DESC by rating(High to Low)</button></li>
                  <li><button class="dropdown-item" type="button"  onClick={() => filterSorting(6)}>DESC by rating(Low to High)</button></li>
  </ul>
</div>

            </div>
          </div>
        </div>
        <div class="row row-grid">
              {
                          products.map((items, index) => {
                            return (
                              <ProductCard key={index} items={items} type="2"/>
                            )
            
                          })
                        }
           
  </div>
      </div>
    </div>
  </div>
</div>
    </>
  )
}
