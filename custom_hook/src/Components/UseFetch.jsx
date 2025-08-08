import React, { useEffect, useState } from 'react'

 const useFetch = (url) => {
    const[data,setData]=useState(null);

      if (!url) return; // prevent fetch if url is empty or undefined


    useEffect(()=>{
        fetch(url).then((res)=>res.json())
        .then((data)=>setData(data))
        .catch((error) => {
            console.error('Fetch error:', error);
            setData(null);
          });
      }, [url]);
  return [data]
}

export default useFetch