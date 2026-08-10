import './App.css'
function Footer({contact , phone ,footerparagraph, email, emaillink,twitterlink,instagramlink, location ,image ,linkheading, recipe , shop ,wholesale ,formheading , formparagraph , formlink , socialheading , facebook ,facebooklink, instagram ,twitter}){
    return(
        <section className="footer-section">
            <div className="footer-container">
                <div className="footer-content">
                    <h2>{contact}</h2>
                    <p className='phone'>{phone}</p>
                    <a href={emaillink}>{email}</a>
                    <h2>{location}</h2>
                    <img src={image} alt={location} />
                </div>
                <div className="footer-content">
                    <h2>{linkheading}</h2>
                    <ul>
                        <li><a href={recipe}> Recipe</a></li>
                        <li><a href={shop}> Shop</a></li>
                        <li><a href={wholesale}>Wholesale</a></li>
                    </ul>
                </div>
                <div className="footer-content">
                    <h2>{formheading}</h2>
                    <p>{formparagraph}</p>
                    <form className='form' action="submit">
                        <input type=" text" placeholder="Your Email" />
                        <button onClick={() => window.open(formlink , "_blank" ,"noopener,noreferrer")}>sign Up</button>
                    </form>
                </div>
                <div className="footer-content">
                    <h2>{socialheading}</h2>
                    <div className='footerSocial'>
                    <a href={facebooklink}><div className='facebook'></div></a>
                    <a href={twitterlink}><div className='twitter'></div></a>
                    <a href={instagramlink}><div className='instagram'></div></a>
                    </div>
                </div>
            </div>
            <p className='text-white'>{footerparagraph}</p>
        </section>
    );
}
export default Footer;
