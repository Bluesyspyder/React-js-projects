import React from 'react'
import { useState,useEffect } from 'react'
function load_more_button() {
  
  const [count,setCount] = useState(0);
  const [loading,setLoading] = useState(false);
  const [products,setProducts] = useState([]);
  const [disabled,setdisabled] = useState(false);


  async function fetchProducts()
    {
      try {
        const response = await fetch(`https://dummyjson.com/products?limit=20&skip=${count === 0 ? 0 : count*20}`);

        const result = await response.json();


        // if(result & result.products && result.products.length)
        // {
        //   setLoading(true);
        //   setProducts(result.products);
        // }

        setProducts(prev =>[...prev,...result.products]);
        console.log(result);
        setLoading(false);
      }
      catch (e) {
        console.log(e);
        setLoading(true);
      }
    }


    if(loading)
    {
      return <div><span>Loading ! Please wait</span></div>
    }

  useEffect(() => {
    fetchProducts()
  },[count]);

  useEffect(() => {
    if(products && products.length === 194)
    {
      // alert('bkl aur kya chahiye tereko ?');
      setdisabled(true);
    }
  },[products]);

  return (
    <div className='bg-slate-800'>
      <div className='items-center grid grid-cols-4 gap-2.5 cursor-pointer mx-12'>
        {
          products && products.length ? products.map(item => <div className='flex flex-col items-center border-2 rounded-xl bg-amber-200 mt-4' 
          key={item.id}>
            <img className='w-40 h-40 object-cover mx-auto' 
            src={item.thumbnail} 
            alt={item.title}/>
            <p className='font-bold mx-2 h-18'>{item.title}</p>
          </div>)
          : null
        }
      </div>

      <div className='flex justify-center items-center p-8'>
        {products.length < 194 && (<button disabled={disabled} className='flex flex-col gap-5 cursor-pointer p-2 border-2 bg-slate-500 text-white' onClick={() => setCount(count+1)}>
          Load More Products
        </button>)}
        {products.length === 194 && (<p className='text-2xl text-white font-bold p-2 '>
          That is all we have to offer.
        </p>)}
      </div>
    </div>
  )
}

export default load_more_button