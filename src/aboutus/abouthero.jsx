import '../App.css'
function AboutHero({ title, description }) {
    return (
        <div className="about-hero-section bg-[#E5E7EB] h-auto w-100% w-md-[400px] flex flex-col items-center justify-center p-4 md:p-8 gap-4    ">
            <h1>{title}</h1>
            <p>{description}</p>
        </div>
    );
}
export default AboutHero;