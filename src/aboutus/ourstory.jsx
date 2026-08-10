import Story from "./story";
import '../App.css'
import ourStoryImage from '../assets/naturalli-about.webp'
function OurStory() {
    const paragraph1 = "At Naturalli, we believe that food should be as nature intended—pure, wholesome, and nourishing. We are more than just a brand; we are a movement, reconnecting you with the power of natural, unprocessed foods that fuel both body and soul.";
    const paragraph2 = "Rooted in Kenya, we celebrate the richness of our land by offering nutrient-dense, earth-friendly foods that honor tradition while embracing modern wellness.";
    const paragraph3 = "Supporting local farmers, suppliers, and communities. By sourcing our ingredients sustainably and keeping production local, we create jobs, strengthen the economy, and empower small-scale producers.";
    const paragraph4 = "Welcome to Naturalli. Stay True to nature and taste its pure goodness in every bite.";

    return (
        <section className="ourstory-section bg-[#F3E8FF] h-auto w-100% flex flex-col items-center justify-center p-4 md:p-8 gap-4">

            <Story
                title="Our Story"
                content={
                    <>
                        <h1 className="text-3xl font-bold text-[#000000]">Our Story</h1>
                        <div className="story-text flex flex-col items-center text-center md:items-center justify-center gap-2">
                            <p className="text-[#000000]">{paragraph1}</p>
                            <p className="text-[#000000]">{paragraph2}</p>
                            <p className="text-[#000000]">{paragraph3}</p>
                            <p className="text-[#000000]">{paragraph4}</p>
                        
                    </div> </>}
                image={ourStoryImage}
            />
        </section>
    )
}
export default OurStory;