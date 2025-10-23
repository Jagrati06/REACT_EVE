// import Comp1 from "./Components/Comp1";
import Comp2 from "./Components/Comp2";
import image from"./assets/girl.jpg"
import image1 from"./assets/ballu.jpg"
import image2 from"./assets/boy.jpg"


const App =()=>{
  return(
    // <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:"10px",}}>
    //   <Comp1 name="Jagrati Jain" age="21" country="India"/>
    //    <Comp1 name="Balram Tomar" age="21" country="India"/>
        
    // </div>  

    <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:"10px",}}>
      <Comp2 image ={image} name="jagrati jain"  country="India"/>
      <Comp2 image={image2} name="ballu tomar" country="Apni dunia"/>
    </div>
  );

}
export default App;