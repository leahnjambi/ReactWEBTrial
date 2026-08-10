import hero from '../assets/hero-image.webp'
import nongmo from '../assets/NonGMO-Naturalli.webp'
import crafted from '../assets/SeedCrafted.webp'
import shield from '../assets/icons/shield-check.svg'
import apple from '../assets/icons/apple.svg'
import droplet from '../assets/icons/droplet.svg'
import Pro from '../homepage/pro'
import Prosadv from './advs'
import '../App.css'

function Props() {
    return (
        <section className='props-section bg-white h-auto w-100% flex flex-col items-center justify-center p-4 md:p-8 gap-4'>
            <h1>What Make Us Different</h1>
            <div className='props-container align-center justify-center flex flex-col md:flex-row gap-4'>
            <div>
                <Pro
                    image={nongmo}
                    title={"Plant-Based Protein"}
                    description={"Protein sourced from plants."}
                />
            </div>
            <div>
                <Pro
                    image={crafted}
                    title={"Non-GMO"}
                    description={"Our products are non-GMO."}
                />
            </div>
            <div>
                <Pro
                    image={nongmo}
                    title={"Organic Support"}
                    description={"We proudly support organic practices."}
                />
            </div>
            <div>
                <Pro
                    image={hero}
                    title={"Seed Crafting"}
                    description={"Our seed crafting is amazing"}
                />
            </div>
            </div>
            <Prosadv/>
        </section>
        


    );
}
export default Props;