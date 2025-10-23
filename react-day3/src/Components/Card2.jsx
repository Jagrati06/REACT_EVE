import cssImage from"../assets/css.png"
const  Card2=()=>{
    return(
        <div className="card">
        <img src={cssImage} alt="loading" className="cardImg"/>

        <h2>Cascading Style Sheets</h2>
        <p>Cascading Style Sheets is a style sheet language used for specifying the presentation and styling of a document written in a markup language such as HTML or XML. CSS is a cornerstone technology of the World Wide Web, alongside HTML and JavaScript.</p>

        </div>
    );
}

export default Card2;