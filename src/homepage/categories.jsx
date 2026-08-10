import Category from "./category";
import cereal from '../assets/cereals_grains.webp'
import superfood from '../assets/super_foods.webp'
import nuts from '../assets/nuts.webp'
import driedfruits from '../assets/dried_fruits.webp'
import seeds from '../assets/seeds2.webp'
import Enquiries from "./enquiries-section";
import '../App.css'

function Categories() {
    return (
        <section className="category-section">
            <div className="product-categories">
            <div className="product-category">
                <Category
                    image={cereal}
                    title={"Cereals & Grains"}
                    paragraph={"Nutritious cereals and grains for a healthy start to your day"}
                    link={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
                />
                <Category
                    image={superfood}
                    title={"Superfood Mixes"}
                    paragraph={"Powerful superfood blends to boost your nutrition and energy."}
                    link={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
                />
                <Category
                    image={nuts}
                    title={"Nuts"}
                    paragraph={"A variety of nutritious nuts for snacking and cooking."}
                    link={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
                />
            </div>
            <div className="product-category">
                <Category
                    image={seeds}
                    title={"Seeds"}
                    paragraph={"Nutrient-rich seeds to add to your meals or enjoy as a snack."}
                    link={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
                />
                <Category
                    image={driedfruits}
                    title={"Dried Fruits"}
                    paragraph={"Sweet and chewy dried fruits for a natural energy boost."}
                    link={"https://www.healthyu.co.ke/?s=naturalli&post_type=product&dgwt_wcas=1"}
                />
            </div>
            <div>
                <Enquiries/>

            </div>
            </div>

        </section>
        



    );
}
export default Categories;