import { React, useEffect, useState } from 'react'

function Scroller({url}) {
  
  const [data,setData] = useState([]);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const [scrollpercent,setScrollpercent] = useState(0);

  async function fetchData(URL)
  {
    try {
      setLoading(true);
      const response = await fetch(URL);
      const data = await response.json();

      console.log(data);
      setData(data.products);
      
    } catch (e) {
      console.log(e);
      setError(e.message);
    }
    finally{
      setLoading(false);
    }
  }
  
  useEffect(() => {
    fetchData(url);
  },[url]);

  function handlescrollpercentage()
  {
    console.log(document.body.scrollTop,document.documentElement.clientHeight);
    
  }


  useEffect(() => {
    window.addEventListener('scroll',handlescrollpercentage);

    return () => {
      window.removeEventListener('scroll',() => {

      })
    }
  },[scrollpercent]);


  return (
    <div className='w-screen h-screen flex flex-col jsutify-center items-center font-bold'>
      <p className='text-4xl mb-10 underline'>Custom Scroll indicator</p>
      <div className='text-center '>
        {
          data && data.length > 0 ? data.map((dataitem) => <p>{dataitem.title}</p>) :null
        }
      </div>
    </div>
  )
}

export default Scroller