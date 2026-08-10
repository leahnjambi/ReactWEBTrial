import '../App.css'
import MyNav from '../homepage/navbar'
import AboutHeroSection from './hero'
import OurStory from './ourstory'
import OurValues from './our_values'
import Commitment from './commitment'
import FooterSection from '../footer_section'
function AboutSection() {

    return (
        <>
        <div id="AboutSection">
            <MyNav/>
            <AboutHeroSection />
            <OurStory />
            <OurValues />
            <Commitment />
            <FooterSection />

        </div>
            
        </>
    );
}
export default AboutSection;