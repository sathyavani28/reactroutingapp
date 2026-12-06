import React, { useState } from 'react'

export default function DemoLocal() 
{ 
     const [formdata,setFormData] = useState({
             name:"",
             location:"" 
         })
    
     const handleChange = (e) => {

             const {id,value} = e.target
             setFormData({...formdata,[id]:value})
     }



     const savedata = () => {
             localStorage.setItem("name",formdata.name)
             localStorage.setItem("location",formdata.location)

     }

     const removename = () => {
           localStorage.removeItem("name")
     }

     const cleardata = () => {
        localStorage.clear()
     }





  return (
    <div>
         <h3>Local Storage Demo</h3>

        <input type="text" id="name" placeholder='Enter Name' onChange={handleChange}/>
        <input type="text" id="location"  placeholder='Enter Location' onChange={handleChange}/>


        <button onClick={savedata}>Save</button>
        <button onClick={removename}>Remove Name</button>
        <button onClick={cleardata}>Clear All</button>

        <p>Name: {localStorage.getItem("name")}</p>
        
        <p>Location: {localStorage.getItem("location")}</p>
      

    </div>
  )
}
