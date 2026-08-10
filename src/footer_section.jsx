import Footer from "./footer";
import './App.css'
import location from '../src/assets/location1.png'
import facebook from '../src/assets/icons/facebook.svg'
import twitter from '../src/assets/icons/xsvg.svg'
import instagram from '../src/assets/icons/instagram.svg'


function FooterSection (){
    return(
        <Footer
        
        contact={"Contact Us"}
        phone={"Phone: +254 709 694000"}
        emaillink={"in"}
        email={"Info@healthy-u2000.com"}
        location={"Location"}
        image={location}
        location={"Location"}
        linkheading={"Quick Links"}
        recipe={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
        shop={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
        wholesale={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
        formheading={"Sign Up for Email"}
        formparagraph={"Send me Healthy Living news, updates and offers."}
        formlink={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
        socialheading={"Follow Us"}
        facebooklink={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
        facebook={facebook}
        twitterlink={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
        twitter={twitter}
        instagramlink={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
        instagram={instagram}
        facebooklink={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
        footerparagraph={"@ 2026 Naturalli. All Rights Reserved."}
        />
        
        

    );
}
export default FooterSection;