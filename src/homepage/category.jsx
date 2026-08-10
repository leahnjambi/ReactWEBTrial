import '../App.css'
function Category({image , title , paragraph , link}){
    return(
        <div className='categories-container'>
            <div className='category-container'>
                <img src={image} alt={title} />
                <h1>{title}</h1>
                <div className='product-overlay'>
                    <p>{paragraph}</p>
                    <button onClick={() => window.open(link, "_blank", "noopener,noreferrer")}>View More</button>
                </div>
            </div>
        </div>
    );
}
export default Category;