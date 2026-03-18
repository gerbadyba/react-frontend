import React from 'react'

import { useState, useEffect } from 'react'
import axios from 'axios'

import { useNavigate } from 'react-router-dom'

const GetProducts = () => {

  // initialize our hooks
  const[loading,setLoading]=useState("");
  const[error,setError]=useState("");
  // [] shows a list of products stored that are in form of a list
  const[products,setProducts]=useState([]);

  const navigate = useNavigate()

  const images_url="https://gavi.alwaysdata.net/static/images/"

  // function to fetch/get data from the api
  const fetchProducts=async()=>{

    setLoading("Please wait as we retrieve your products")

    try{

    // call our api
    const response=await axios.get("https://gavi.alwaysdata.net/api/getproductsdetails")
    
    console.log("The response is",response);

    setProducts(response.data)

    setLoading("")
    
    } catch(error){
      setLoading("")
      setError(error.message)
    }
  }
  // end of function where we call useEffect

  useEffect(()=>{
    fetchProducts()
  },[])

  return (
    <div  className='row'>

      <h1>Available products</h1>
      <p  className='text-warning'>{loading}</p>
      <p  className='text-danger'>{error}</p>

      {/* calling .map to iterate/loop through each item */}

      {products.map((product) =>(


      <div  className='justify-content-center col-md-3'>

        <div  className='card shadow m-3'>

          <img src={images_url + product.product_photo} alt="bike" className='product_img mt-5'/>

          <div  className='card-body'>

            <p  className='text-primary'>{product.product_name}</p>
            <p  className='text-secondary'>{product.product_description}</p>
            <p  className='text-success'>KSH {product.product_cost}</p>

            {/* {state:{product}} */}
            <input type="button" className='btn btn-secondary w-100'  value={"Purchase Now"}  onClick={()=>navigate("/mpesa" ,{state:{product}})}/>

          </div>

        </div>

      </div>
      // the below maps the entire div
      ))}

        
    </div>
  )
}

export default GetProducts