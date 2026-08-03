import { useState } from "react";
import './index.css'
import { Link } from "react-router-dom";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa";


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
        <div className="login-container">
            <div className="login-form-container">
                <form className= "login-form-container-elements" onSubmit={submitForm}>
                <h1>Welcome to e-shopping</h1>
                <div className="login-element-container">
                    <label className="login-label-element">Email</label>
                    <input className= "login-input-element" type="email"/>
                </div>
                <div className="login-element-container">
                    <label
                    className="login-label-element"
                    >Password</label>
                   <div>
                    <div className="login-element-password-container">
                        <input 
                        className="login-input-password-element"
                        type={isShowPassword ? 'text' : 'password'}/>
                        <span className= "login-toggle-element" onClick={() => setShowPassword(!isShowPassword)}>
                            {isShowPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </span>
                    </div>
                   </div>
                </div>
                <button type="submit"
                className="login-submit-button"
                >Submit</button>
            </form>
            <div className="login-signup-container">
                <h1 className="login-signup-name">Not an Account</h1>
                <Link to="/register" className="login-signup-button">Sign Up</Link>
            </div>
            </div>
        </div>

    )
}

export default Login