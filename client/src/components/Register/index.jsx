import { useState } from "react";
import {useForm} from 'react-hook-form'
import { Link } from "react-router-dom";

import { FaRegEyeSlash, FaRegEye } from "react-icons/fa";
import './index.css'


function Register() {
    const {register, handleSubmit} = useForm()
    const [isShowPassword,setShowPassword] = useState(false)

    const showPasswordToggle = (e) => {
        setShowPassword(e.target.checked)
    }

    const submitForm = (e) => {
        e.preventDefault()
        console.log('Form Submitted Successfully')
        alert('Form Submitted Successfully')
    }

    const redirectLoginPage = () => {
        <Link to="/login"></Link>
    }

    return(
        <div className="register-container">
            <div className="register-form-container">
                <form className= "register-form-container-elements" onSubmit={handleSubmit(submitForm)}>
                <h1>Welcome to e-shopping</h1>
                <div className="register-element-container">
                    <label className="register-label-element">Name</label>
                    <input className= "register-input-element" type="name"/>
                </div>
                <div className="register-element-container">
                    <label className="register-label-element">Email</label>
                    <input className= "register-input-element" type="email"/>
                </div>
                <div className="register-element-container">
                    <label className="register-label-element">
                        Enter Password
                    </label>
                    <div className="register-element-password-container">
                        <input 
                        className="register-input-element-password"
                        type={isShowPassword ? 'text' : 'password'}
                        />
                        <span className= "toggle-element" onClick={() => setShowPassword(!isShowPassword)}>
                            {isShowPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </span>
                    </div>
                </div>
                <div className="register-element-container">
                    <label className="register-label-element">
                        Enter Password
                    </label>
                    <div className="register-element-password-container">
                        <input 
                        className="register-input-element-password"
                        type={isShowPassword ? 'text' : 'password'}
                        />
                        <span className= "toggle-element" onClick={() => setShowPassword(!isShowPassword)}>
                            {isShowPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </span>
                    </div>
                </div>
                
                <button type="submit" className="register-submit-button">
                    Submit
                </button>
            </form>
            <div className="register-signup-container">
                <h1 className="register-signup-name">Have an Account</h1>
                <Link to="/login" className="register-signup-button">Sign In</Link>
            </div>
            </div>
        </div>
    )

}

export default Register