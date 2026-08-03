import { useState } from "react";
import './index.css'




function Login() {
    const [isAdmin,setAdmin] = useState(false)
    const [isShowPassword,setShowPassword] = useState(false)

    const submitForm = (e) => {
        e.preventDefault()
        console.log('Form Submitted Successfully')
        alert('Form Submitted Successfully')
    }

    const showPasswordToggle = (e) => {
        setShowPassword(e.target.checked)
    }

    return(
        <div className="container">
            <div className="form-container">
                <form className= "form-container-elements" onSubmit={submitForm}>
                <h1>Welcome to e-shopping</h1>
                <div className="element-container">
                    <lable className="label-element">Email</lable>
                    <input className= "input-element" type="email"/>
                </div>
                <div className="element-container">
                    <label
                    className="label-element"
                    >Password</label>
                    <input 
                    className="input-element"
                    type={isShowPassword ? 'text' : 'password'}/>
                </div>
                <div className="show-password-container">
                    <input type="checkbox" onChange={showPasswordToggle}/>
                    <p>Show Password</p>
                </div>
                <button type="submit"
                className="submit-button"
                >Submit</button>
            </form>
            <div className="signup-container">
                <h1 className="signup-name">Not an Account</h1>
                <button className="signup-button">Sign Up</button>
            </div>
            </div>
        </div>

    )
}

export default Login