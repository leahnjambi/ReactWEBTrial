import MyNav from "../homepage/navbar";
import FooterSection from "../footer_section";
import ProductHero from "./producthero";
import ImageSection from "./image-section"
function ProductSection(){
    return(
        <>
        <MyNav/>
        <ProductHero/>
        <ImageSection/>
        <FooterSection/>
        </>

    )
}
export default ProductSection;