import React , {useState}  from 'react'
import "./LoginPopup.css"
import { set, useForm } from 'react-hook-form'
import { StoreContext } from '../../context/StoreContext';
import { useContext } from "react"

const LoginPopup = ({setShowLogin}) => {
    const [currentValue , setCurrentValue] = useState("Login")
    const {
    register,
    handleSubmit,
    watch,
    formState: { errors ,isSubmitting},
  } = useForm()

  const onSubmit = (data) => console.log(data)
    return (
        <div className='LoginPopup-container'>
            <div className="LoginPopup">
                <div className="LoginPopup-header">
                    {currentValue === "Sign up" ? <h2>Sign up</h2> : <h2>Log in</h2>} 
                    <button onClick={()=>setShowLogin(false)} className='close-button'>X</button>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className='LoginPopup-form'>
                    {currentValue === "Sign up" ? <input {...register("name", { required: true })} type="text" placeholder='Your Name'  /> : <></>}
                    <input {...register("email", { required: true })} type="email" placeholder='Your Email'  />
                    <input {...register("password", { required: true , minLength : {value:6,message:"Password should have atleast 6 characters"}})} type="password" placeholder='Password'  />
                    {errors.password && <p className='error'>{errors.password.message}</p>}
                    <button type='submit' className='LoginPopup-submit'>{currentValue === "Sing up" ? "Create Account" : "Login"}</button> 
                    <div className="agree">
                        <input {...register("check", { required: true})} type='checkbox'  />
                        <label>I agree to the terms of use & privacy policy.</label>
                    </div>
                </form>
                <div className="LoginPopup-fotter">
                    {currentValue === "Sign up" ?<> <p>Already have an account?</p> <span onClick={()=>setCurrentValue("Login")}>Click here</span> </> :<> <p>Create a new account</p> <span onClick={()=>setCurrentValue("Sign up")}>Click here</span></>}
                </div>
            </div>

        </div>
    )
}

export default LoginPopup
