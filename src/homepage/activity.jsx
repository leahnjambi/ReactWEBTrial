import '../App.css'
function Activity({title , paragraph}){
    return(
        <div className="activity">
            <h3>{title}</h3>
            <p>{paragraph}</p>
        </div>
    );
}
export default Activity;