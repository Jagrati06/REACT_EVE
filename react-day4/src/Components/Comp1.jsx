function Comp1(props) {
  return (
    <div
      style={{
        border: "2px solid black",
        width: "400px",
       textAlign: "center",
       padding:"10px"
       
      }}
    >
      <h1>My Name is{props.name} and i{props.age} am years old.</h1>
      <p>I am from{props.country}</p>
    </div>
  );
}
export default Comp1;