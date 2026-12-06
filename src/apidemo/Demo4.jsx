import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Demo4() 
{
    const [data,setData] = useState([])
    const [error,setError] = useState("")

    const url = "https://fakestoreapi.com/products"
    
    const fetchData = async () => {
        try 
         {
           const response = await axios.get(url)
           setData(response.data)
         } 
         catch(error) 
        {
           setError(error.message)
        }
    }

    useEffect(() => {
        fetchData() // function call  
    }, [])  // empty dependency
    
   
      
    

  return (
    <div>
                 <h3>API Demo - axios try catch</h3>

          {  data.length>0 ?  (
                <table align='center' border={1}>
                    <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Description</th>
                  </tr>
                  </thead>
                  <tbody>

              {
                data.map( (product,index)   => (
                     <tr key={index}>
                      <td>{product.id}</td>
                      <td>{product.title}</td>
                      <td>{product.price}</td>
                      <td>{product.category}</td>
                     </tr>
                ))}
                </tbody>
                         </table>      
           ) :
               
               error ? <p>{error}</p>  :

               <p>Loading Data .................</p>
        }
   </div>
  )              
}
