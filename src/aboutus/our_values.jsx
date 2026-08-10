import Ouradv from '../homepage/ouradv'
import '../App.css'
function OurValues() {
    return(
        <section className="our-values bg-[#E5E7EB] h-auto w-100% flex flex-col items-center justify-center  md:p-8 gap-2">
        <div className="props-container">
            <Ouradv
            svg={
                <div className="leaf"></div>
            }
            title={"Natural Ingradients"}
            description={"We use only the purest, natural ingredients in all our products."}
            />
            <Ouradv
            svg={
                <div className="users"></div>
            }
            title={"Customer First"}
            description={"Your health and satisfaction are our top priorities."}
            />
            <Ouradv
            svg={
                <div className="love"></div>
            }
            title={"Ethical Practices"}
            description={"We believe in fair trade and sustainable sourcing."}
            />
            <Ouradv
            svg={
                <div className="globe"></div>
            }
            title={"Environmental Responsibility"}
            description={"We're committed to reducing our environmental impact."}
            />
        </div>
        </section>
    )
}
export default OurValues;