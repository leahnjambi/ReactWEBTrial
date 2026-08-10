import '../App.css'
function  Recipe({image, imagetitle}){
    return(
        <div className="recipe-con">
            <img src={image} alt={imagetitle} />
        </div>
    )
}
export default Recipe;