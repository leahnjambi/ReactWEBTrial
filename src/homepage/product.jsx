import '../App.css'
function Product({ image, title, paragraph, buttontext }) {
    return (
        <div>
            <div className="product-container">
                <img src={image} alt={title} />
                <h1>{title}</h1>

                <div className="product-overlay ">
                    <p>{paragraph}</p>
                    <button>{buttontext}</button>
                </div>
            </div>


        </div>

    );
}
export default Product;