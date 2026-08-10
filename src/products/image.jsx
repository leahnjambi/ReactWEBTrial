import "../App.css"
function Imagecontainer({image ,title}){
    return(
        <>
        <div className="product">
            <img src={image} alt={title} />
        </div>
        
        </>
    )
}
export default Imagecontainer;