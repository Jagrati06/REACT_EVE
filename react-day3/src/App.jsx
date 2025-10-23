import Card from"./Components/Card.jsx";
import Card2 from"./Components/Card2.jsx";
import"./App.css";
import"./Components/Card.css";

const App = () =>{
  return(
    <div className="app">
     <Card/>
     <Card2/>
    </div>
  );
};

//named export
// export let num1= 12;
// export let num2 = 15;

// export function abc(){
//   console.log("Hello");
  
// }

export default App;
