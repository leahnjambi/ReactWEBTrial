import hero from '../assets/heroimage.jpg'
import '../App.css'
export default function HeroSection(){
    return(
        <>
        <section className="herosection"id="herosection">
            <div className='heroImg'>
                <img src={hero} alt="hero" />
            </div>

        </section>
        </>

    );
}