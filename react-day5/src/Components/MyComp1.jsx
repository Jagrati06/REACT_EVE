import { useState } from "react";

function MyComp1(){
    const [name,setName]=useState("Jagrati Jain");

    const changeName=()=>setName("Chhavi Jain");

    return(
        <div>
            <h1>{name}</h1>
            <button onClick={changeName}>Change Name</button>
            </div>
            );
};

export default MyComp1;