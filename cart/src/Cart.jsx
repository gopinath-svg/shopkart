// import React, { useState } from 'react'

// function Cart() {
// const [data, setData] = useState([]);
// const [index, SetIndex] = useState(0);

// fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json())
// .then(data => setData(data))


// const currentProduct = data[index]

// const nextProduct = () => {
//   SetIndex(index+1)
// }
// const pretProduct = () => {
//   SetIndex(index-1)
// }

//   return (
//     <div>
// {
//   // data.map((product) => (
//   //   <div className="con">
//   //     <h3>{product.name}</h3>
//   //   </div>
//   // ))
// currentProduct ? <div className="main">
//    <h3>{currentProduct.name}</h3>
//           <p>Email: {currentProduct.email}</p>
//           <p>Company: {currentProduct.company.name}</p>
// </div> 
// :
// <div className="sub">
//   <p>Loading</p>
// </div>
// }


// <div className="btn">
//   <button onClick={pretProduct} disabled={index === 0}>Back</button>
//   <button  onClick={ nextProduct} disabled={index === data.index-1}>Next</button>
// </div>
// </div>
    
//   )

// }

// export default Cart

import React, { useState, useEffect } from 'react';

function Cart() {
  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Fetching product list
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  const currentProduct = products[index];

  const nextProduct = () => {
    if (index < products.length - 1) {
      setIndex(index + 1);
    }
  };

  const prevProduct = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };
 
  return (
    <div className='container'>
      {currentProduct ? (
        <div className="product">
          <h3>{currentProduct.title}</h3>
          <img src={currentProduct.thumbnail} alt={currentProduct.title} width={200} />
          <p>{currentProduct.description}</p>
          <p className='price'>Price: ${currentProduct.price}</p>
        </div>
      ) : (
        <div>Loading...</div>
      )}

      <div className="buttons">
        <button onClick={prevProduct} disabled={index === 0} className='btn1'>
          Previous
        </button>
        <button onClick={nextProduct} disabled={index === products.length - 1} className='btn2'>
          Next
        </button>
      </div>
    </div>
  );
}

export default Cart;
