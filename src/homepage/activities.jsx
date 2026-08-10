import Activity from "./activity";
import '../App.css'
function Activities(){
    return(
        <section className="activity-section">
            <div className="activity-container">
            <Activity
            title={"Bulk Discounts"}
            paragraph={"Enjoy exclusive bulk pricing for large orders."}
            />
            <Activity
            title={"Eco-Friendly Packaging"}
            paragraph={"Our products are delivered in eco-friendly, sustainable packaging."}
            />
            <Activity
            title={"Fast Worldwide Shipping"}
            paragraph={"We offer quick and reliable worldwide shipping."}
            />
            </div>
            
        </section>
    );
}
export default Activities;