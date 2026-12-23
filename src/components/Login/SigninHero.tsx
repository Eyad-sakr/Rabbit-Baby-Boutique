// import { NavLink } from "react-router-dom";
import NoxLogo from '../NoxLogo/NOXLOGO';

function SigninHero() {
  return (
    <div className="panel-left">
    <div className="circle-ring"></div>
 
    <div className="brand-mark">
      <div className="logo-text"><NoxLogo/></div>
      <div className="logo-divider"></div>
      <div className="logo-sub">Egypt · London · New York</div>
    </div>
 
    <div className="editorial-headline">
      <div className="issue-label">Autumn Collection MMXXV</div>
      <h2 className="headline-main">
        The Art<br/>of Quiet
        <em>Luxury.</em>
      </h2>
    </div>
 
    <div className="editorial-footer">
      <div className="collection-tag">New Arrivals</div>
      <div className="collection-name">Le Jardin Noir — AW 2025</div>
    </div>
  </div>
  );
}

export default SigninHero;
