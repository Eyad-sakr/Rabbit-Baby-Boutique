import SignInForm from "../components/Login/SignInForm";
import SigninHero from "../components/Login/SigninHero";
function Login() {
    
    return (<>
    <div className="LoginPage">
        <SigninHero/>
        <SignInForm />
    </div>
    </>
  )
}

export default Login