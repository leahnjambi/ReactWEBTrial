import '../App.css'
import '../index.css'
function Enquiry({title , paragraph , image , link}){
    return(
        <div className="enquiry-container">
            <h1 text-xl font-bold>{title}</h1>
            <p text-base text-white>{paragraph}</p>
            <img src={image} alt={title} />
            <button onClick={() => window.open(link, "_blank", "noopener,noreferrer")}>Contact Us</button>
        </div>

    );
}
export default Enquiry;