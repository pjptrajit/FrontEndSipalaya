import React, { useEffect } from 'react'
import { useProductContext } from '../hooks/useProductContext'
import useFetchProduct from '../hooks/useFetchProduct';
import image from '../assets/mern.png';
import { FaCartArrowDown } from "react-icons/fa";


function Courses() {
  useFetchProduct();

  const { state } = useProductContext();

  // console.log(state.data);
  // console.log(state.error);



  return (
    <div className='mt-[10vh]'>
      <div>
        {state.loading && <p className='text-2xl text-red-500'>Loading...</p>}
        {state.data.length > 0 ? (state.data.map((value) => {
          const { name, title, description, price } = value
          return (
            <div key={value._id} >
              {/* <h1 >{name}</h1> */}
              <img src={`http://localhost:9000/image/${value.image}`} alt="" />
              <h1 className='text-xl font-bold'>{title}</h1>
              {/* <h1>{description}</h1> */}
              <h1>Rs.{price}</h1>
              <button className='w-full flex flex-row justify-center items-center gap-2.5 py-2.5 text-lg border'><FaCartArrowDown size={30}/> Add to cart</button>
            </div>
            
          )
        })) : (<p className='text-2xl text-red-500'>{state.error}</p>)}
      </div>
    </div>
  )
}

export default Courses