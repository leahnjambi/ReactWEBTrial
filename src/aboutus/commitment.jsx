import Story from "./story"
import Commitmentimg from "../assets/our-commitment.webp"
function Commitment() {
    return(
        <section className="commitment-section bg-[#FCA5A5] h-00% w-100% flex flex-col items-center justify-center p-4 md:p-8 gap-4  ">
        <Story
            image={Commitmentimg}
            title="Our Commitment"
            content={
                <>
                <h1>Our Commitment</h1>
                <div className="story-text flex flex-col  gap-2">
                    <p className="text-[#4B5563]">At Naturalli, we're committed to transparency, quality, and sustainability. We believe that what you put on your body is just as important as what you put in it. That's why we ensure all our products are:</p>
                    <ul className="list-disc list-inside text-[#4B5563]">
                        <li>100% Natural</li>
                        <li>Organic Certified</li>
                        <li>Cruelty-Free</li>
                        <li>Environmentally Friendly</li>
                        <li>Free from Synthetic Additives and Preservatives</li>
                    </ul>
                </div> </>
            }
        />
        
        </section>

    )
}
export default Commitment;