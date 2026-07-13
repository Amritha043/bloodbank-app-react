import axios from 'axios'
import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const AddDonor = () => {
    const [input,changeInput]=useState(
        {
          
    donor_name: "",
    age: "",
    gender: "",
    blood_group: "",
    phone: "",
     email: "",
  city: "",
  weight_kg: "",
  last_donation_date: ""
        }
    )
     const inputHandler = (event)=>{
                changeInput({...input,[event.target.name]:event.target.value})
    }
const readValue = () => {
    console.log(input);

    axios.post("https://host-demo-app.onrender.com/api/add-donor", input)
        .then((response) => {
            console.log(response.data);
            alert("Donor added successfully");
        })
        .catch((error) => {
            console.error("Error adding donor", error);
        });
}; 


  
  return (
    <div>
        <NavigationBar/>
         <div className="container">
           <h2 className="heading">
    <i className="bi bi-heart-pulse-fill me-2"></i>
     Donor Registration
</h2>
 <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-5">

            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="row g-4">
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                            <label htmlFor="" className="form-label text-light"><b>Donor Name</b></label>
                            <input type="text" className="form-control" name="donor_name" value={input.donor_name} placeholder="Enter Donor Name" onChange={inputHandler}/>
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"> <b>Age</b></label>
                            <input type="text" className="form-control" name="age" value={input.age} placeholder="Enter Age" onChange={inputHandler} required/>
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"><b>gender</b> </label>
                              <select className="form-select" name="gender" value={input.gender} onChange={inputHandler}>
                                    <option value="">--- Select Mode ---</option>
                                    <option value="MALE">MALE</option>
                                    <option value="FEMALE">FEMALE</option>
                                    <option value="OTHER">OTHER</option>
                                </select>
                           
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label me-3 ms-1 text-light"><b>Blood Group</b> </label>
                             <input type="text" className="form-control" name="blood_group" value={input.blood_group} placeholder="Enter Blood Group" onChange={inputHandler} required/>

                            </div>
                            

                        
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"><b>Phone</b></label>
                            <input type="tel" className="form-control" name="phone" value={input.phone} placeholder="Enter Phone" onChange={inputHandler} required/>
                        </div>
                         <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"><b>Email</b></label>
                            <input type="email" className="form-control" name="email" value={input.email} placeholder="Enter Email" onChange={inputHandler}/>
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"><b>City</b></label>
                            <input type="text" className="form-control" name="city" value={input.city} placeholder="Enter City" onChange={inputHandler} required/>
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"><b>weight</b></label>
                            <input type="number" className="form-control" name="weight_kg" value={input.weight_kg} placeholder="Enter weight" onChange={inputHandler} required/>
                        </div>
                         <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                             <label htmlFor="" className="form-label text-light"><b>Last donation date</b></label>
                            <input type="date" className="form-control" name="last_donation_date" value={input.last_donation_date} placeholder="Enter last_donation_date" onChange={inputHandler}/>
                        </div>
                        
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <button className="btn btn-submit " onClick={readValue}>
                                         Submit 
                                </button>
                        </div>
                       </div>
                       </div> 
                       
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AddDonor