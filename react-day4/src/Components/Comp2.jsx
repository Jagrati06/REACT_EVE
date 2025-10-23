
function Comp2(props) {
  return (
    <div
      style={{
        border: "2px solid black",
        width: "400px",
        height:"600px",
       textAlign: "center",
       padding:"10px"
       
      }}
    >
    <img src={props.image} alt="image" />
      <h1>My Name is {props.name}.</h1>
      <p>I am from {props.country}</p>
    </div>
  );
}
export default Comp2;