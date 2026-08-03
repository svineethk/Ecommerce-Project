import { useState } from "react";
import {useForm} from 'react-hook-form'

import {Icon} from 'react-icons-kit';
import {eyeOff} from 'react-icons-kit/feather/eyeOff';
import {eye} from 'react-icons-kit/feather/eye'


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

    return(
        <div className="container">
            <div className="form-container">
                <form className= "form-container-elements" onSubmit={handleSubmit(submitForm)}>
                <h1>Welcome to e-shopping</h1>
                <div className="element-container">
                    <label className="label-element">Name</label>
                    <input className= "input-element" type="name"/>
                </div>
                <div className="element-container">
                    <label className="label-element">Email</label>
                    <input className= "input-element" type="email"/>
                </div>
                <div className="element-container">
                    <label className="label-element">
                        Enter the Password
                    </label>
                    <input 
                        className="input-element"
                        type={isShowPassword ? 'text' : 'password'}
                    />
                </div>
                <div className="show-password-container">
                    <input type="checkbox" onChange={showPasswordToggle}/>
                    <p>Show Password</p>
                </div>
                <div className="element-container">
                    <label
                    className="label-element"
                    >Reenter the Password</label>
                    <input 
                    className="input-element"
                    type={isShowPassword ? 'text' : 'password'}
                    />
                </div>
                <div className="show-password-container">
                    <input type="checkbox" onChange={showPasswordToggle}/>
                    <p>Show Password</p>
                </div>
                <button type="submit" className="submit-button">
                    Submit
                </button>
            </form>
            <div className="signup-container">
                <h1 className="signup-name">Not an Account</h1>
                <button className="signup-button">Sign Up</button>
            </div>
            </div>
        </div>
    )

}

export default Register