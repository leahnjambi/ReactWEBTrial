import Imagecontainer from "./image"
import image1 from "../assets/products/KSK_2128copy.webp"
import image2 from "../assets/products/KSK_2215copy.webp"
import image3 from "../assets/products/Naturalli3.webp"
import image4 from "../assets/products/naturalli4.webp"
import image5 from "../assets/products/naturalli5.webp"
import image6 from "../assets/products/naturalli6.webp"
import image7 from "../assets/products/naturalli7.webp"
import image8 from "../assets/products/naturalli8.webp"
import image9 from "../assets/products/naturalli9.webp"
import image10 from "../assets/products/naturalli10.webp"
import image11 from "../assets/products/raisins.webp"
import "../App.css"
function ImageSection(){
    return(
    <section className="image-section">
        <div className="imags-container"> 
            <div className="image-container">
                <div className="productOne">
                    
                    <Imagecontainer
                    image={image1}
                    title={"image1"}
                    />
                </div>
                <div className="product-con-one">
                    <div className="productimage">
                        <Imagecontainer
                    image={image2}
                    title={"hjo"}
                    />
                    </div>
                    <div className="productimage">
                        <Imagecontainer
                    image={image3}
                    title={"ghi"}
                    /></div>
                </div>
            </div>
            <div className="product-con-two">
               <div className="productimage">
                <Imagecontainer
                image={image4}
                title={"image2"}
                />
               </div>
               <div className="productimage">
                <Imagecontainer
                image={image5}
                title={"image2"}
                />
               </div>
               <div className="productimage">
                <Imagecontainer
                image={image6}
                title={"image2"}
                />
               </div>
               <div className="productimage">
                <Imagecontainer
                image={image7}
                title={"image2"}
                />
               </div>
               <div className="productimage">
                <Imagecontainer
                image={image8}
                title={"image2"}
                />
               </div>
               <div className="productimage">
                <Imagecontainer
                image={image9}
                title={"image2"}
                />
               </div>
                
                
                
            </div>
            <div className="lastproduct">
                <div className="lastimage-con">
                    <Imagecontainer
                    image={image11}
                    title={"image10"}
                    />
                </div>
                <div className="productimage">
                    <Imagecontainer
                    image={image10}
                    title={"image 11"}
                    />
                </div>

            </div>

        </div>
    </section>
    )
}
export default ImageSection;