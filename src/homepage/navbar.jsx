import '../App.css'
import logo from '../assets/new_logo.webp'
import AboutSection from '../aboutus/aboutSection'
import { Link } from 'react-router-dom';
function MyNav(){
    return(
        <section className="nav-section flex flex-col h-16 bg-[#9ED4B1]  justify-center" >
            <div className="navigation flex  items-center justify-between " >
                <img src={logo} alt="logo" className="h-100 w-40 pl-5 pb-3" /> 
                <ul className="nav-list flex flex-row gap-4 pr-5 text-[#000000] font-bold text-lg " >
                    <Link to="/" className="hover:text-[#30A54A]">Home</Link>
                    <Link to="/about" className="hover:text-[#30A54A]">About Us</Link>
                    <Link to="/products" className="hover:text-[#30A54A]">Product</Link>
                    <Link to="/recipes" className="hover:text-[#30A54A]">Recipe</Link>
                    <Link to="/faq" className="hover:text-[#30A54A]">FAQ</Link>
                </ul>
            </div>
        </section>

    );
}
export default MyNav;
