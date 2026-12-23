import { Link } from "react-router-dom";

function SignInForm() {
   
  return (<>
    <div className="panel-right">
    <div className="login-header">
      <div className="greeting">Welcome back</div>
      <h1>Sign into<br/>your <span>account.</span></h1>
    </div>
      <form action=''>
    <div className="form-group">
      <label className="form-label" htmlFor="email">Email Address</label>
      <input className="form-input" type="email" required id="email" placeholder="your@address.com" />
      <div className="focus-line"></div>
    </div>
 
    <div className="form-group">
      <label className="form-label" htmlFor="password">Password</label>
      <input className="form-input" type="password" id="password" placeholder="••••••••••••"  />
      <div className="focus-line"></div>
    </div>
 
    <div className="form-row-meta">
      <label className="checkbox-wrap">
        <input type="checkbox" id="remember"/>
        <label htmlFor="remember">Remember me</label>
      </label>
      <a href="#" className="forgot-link">Forgot password</a>
    </div>
 
    <button className="cta-primary" type="button">
      <span>Enter NOX</span>
      <span className="arrow">→</span>
    </button>
 
    <div className="divider-text"><span>or continue as</span></div>
 
    <button className="cta-secondary" type="button">
      <span className="icon-guest"></span>
      <Link to={'/Collections'}>Browse as Guest</Link>
    </button>
 </form>
    <div className="form-footer">
    
        <Link to={'/Register'}><span className="register-prompt">New to NOX?</span></Link>
     <Link to={'/Register'}><span  className="register-link">Create Account →</span></Link> 
      
    </div>
 
    <div className="ornament">
      <div className="ornament-diamond"></div>
      <div className="ornament-line"></div>
      <div className="ornament-text">Est. NOX</div>
    </div>
  </div>

    </>
  )
}

export default SignInForm