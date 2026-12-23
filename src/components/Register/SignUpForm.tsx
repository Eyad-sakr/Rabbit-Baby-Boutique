import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { SignUpSehema } from "./SignUpSehema";
import { Link } from "react-router-dom";
function SignUpForm() {
    
  const {handleSubmit,register, formState : {errors}} = useForm({
     resolver: zodResolver(SignUpSehema),
  });
  interface datatype {
    fullName:string,
    Password:string,
    email:string
    

  }
  const onsubmit =(data:datatype):void=>{
    console.log(data)
  }
  return (
     <form onSubmit={handleSubmit(onsubmit)} >
           <div className="Form-Group">
             <label htmlFor="FullName">Full Name</label>
                <input type="text"
              id="fullName"
              {...register('fullName')}
               placeholder="Your Name" />
               <p>{errors.fullName?.message}</p>
           </div>
           <div className="Form-Group">
             <label htmlFor="Email">Email Address</label>
            <input  type="email"
              id="email"
             {...register('email')}
              placeholder="you@example.com" />
              <p>{errors.email?.message}</p>
           </div>
           <div className="Form-Group">
             <label htmlFor="Password">Password</label>
            <input  type="password"
              id="Password"
              {...register('Password')}
              placeholder="••••••••" />
              <p>{errors.Password?.message}</p>
           </div>
            <div className="Form-Group">
              <label htmlFor="Confirm Password">Confirm Password</label>
            <input  type="password"
              id="Confirm Password"
                {...register('ConfirmPassword')}

              placeholder="••••••••" />
              <p>{errors.ConfirmPassword?.message}</p>
            </div>
            <div className="checkbox-group">
            <input
              type="checkbox"
              id="terms"
              name="terms"
             
            />
            <label htmlFor="terms">
              I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>
            </label>
          </div>

              <button className="submit" type="submit">Sign Up</button>
               <p className="nox-login-link">
            Already have an account? <Link to={'/Login'}>Log in</Link>
          </p>
        </form>
  )
}

export default SignUpForm