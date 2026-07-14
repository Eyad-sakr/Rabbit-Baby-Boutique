import SocialMedia from "./Social-Media"
import FooterContent from "./FooterContent"
const Footer =()=>{
    return(
        <div className="footer">
        <div className="footer-text">NOX <br/>
            Secure Payments • Trusted Quality • Worldwide Shipping
        </div>
        <SocialMedia/>
        <FooterContent/>
        <div className="Copyright-Section">
            © 2026  NOX
            Website Developed by Eyad Sakr
        </div>
      </div>
    )
}
export default Footer;