import Hero from "./hero";

function ProductHero(){
    return (
        <>
        <section className="product-hero-section">
        <Hero
        title={"Discover Natural Wellness"}
        description={" Transform your health with our premium selection of organic supplements and natural products. Your journey to wellness starts here. "}
        buttontext={"Don't Just Take Our Word For It - Try It, Buy Now!"}  
            />
            </section>
        </>

    )
}
export default ProductHero;