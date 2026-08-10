import '../App.css'
function Pro({image , title , description}){
    return(
        <>
        <div className="pro-container flex flex-col items-center justify-center gap-2 p-4 md:p-8    ">
        <img src={image} alt={title} />
        <h1>{title}</h1>
        <p>{description}</p>
        </div>

        </>
        
    );
}
export default Pro;