import { useState } from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";

function MyComp2() {
    const [image, setImage] = useState(<img src={img1} alt="cat" width="200px" height="200px" />);

    const changeImage = () => setImage(<img src={img2} alt="dog" width="200px" height="200px" />);

    return (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
            <h1>Change Image</h1>
             {image}
            <button onClick={changeImage}>Change Image</button>
        </div>
    );
}

export default MyComp2;
