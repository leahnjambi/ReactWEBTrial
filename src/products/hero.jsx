function Hero( {title , description , buttontext}){
    return(
        <div className="product-hero-container w-100% h-100% ">
            <h1>{title}</h1>
            <p>{description}</p>
            <button>{buttontext}</button>
        </div>
    )
}
export default Hero;