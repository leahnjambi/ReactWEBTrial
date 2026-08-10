import '../App.css'
function Pros({title,svg,description}){
    return(
        <>
        <div className="pro-container flex flex-col items-center justify-center gap-2 p-4 md:p-8">
        <div>{svg}</div>
        <h1>{title}</h1>
        <p className="text-[#fffff]">{description}</p>
        </div>
        </>   
    );
}
export default Pros;