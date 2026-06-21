import React from 'react'
import './form.css'

const Form = () => {
    const submitForm = () =>{
        alert("this is Alert")
    }
  return (
    
    
    <div style={{textAlign: 'center', marginTop: '100px'}}>
      
      <form className="registerform" onSubmit={(e) => {e.preventDefault(); submitForm()}}>
        <h2>Register Form</h2>
        <div className="formgroup">
          <label>Name</label>
          <input type="text" className="inputfield" placeholder="Enter name" required/>
        </div>
        
        <div className="formgroup">
          <label>Email</label>
          <input type="email" className="inputfield" placeholder="Enter email" required/>
        </div>

        <div className="formgroup">
          <label>password</label>
          <input type="password" className="inputfield" placeholder="enter password" required/>
        </div>

        <div className="formgroup">
          <label>Confirm password</label>
          <input type="password" className="inputfield" placeholder="Enter again" required/>
        </div>

        <div className="formgroup">
          
          <input type="checkbox"required/>
          <label>I agree terms and conditions</label>
        </div>
        
        <button type="submit" className="submitbtn">Register</button>
      </form>

    </div>
    
    
  )
}
export default Form
