import Pros from '../homepage/ouradv'
import '../App.css'
function Prosadv(){
    return(
        <div className='props-container flex flex-col md:flex-row items-center justify-center gap-4 p-4 md:p-8  '>
            <Pros
            svg={
                <div className="logo"></div>
            }
            title={"100% Natural"}
            description={"Our products are made from pure, natural ingredients sourced responsibly."}
            />
            <Pros
            svg={
                <div className="droplet"></div>    
            }
            title={"Additive-Free"}
            description={"We never use artificial additives or fillers in our products."}
            />
            <Pros
            svg={
                <div className="shield"></div>
            }
            title={"Organic Certified"}
            description={"All our products are certified organic, ensuring the highest quality."}
            />
        </div>
    );
}
export default Prosadv;