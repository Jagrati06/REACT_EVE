import { useState } from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";

function MyComp22() {
    const [currentImage, setCurrentImage] = useState(img1);

    const toggleImage = () => {
        setCurrentImage((prevImage) => (prevImage === img1 ? img2 : img1));
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Image Toggle Component</h1>
            <img
                src={currentImage}
                alt="Animal"
                width="300px"
                height="300px"
                style={{ borderRadius: "10px", boxShadow: "0 0 10px #999" }}
            />
            <br />
            <button onClick={toggleImage} style={{ marginTop: "20px", padding: "10px 20px" }}>
                Toggle Image
            </button>
        </div>
    );
}

export default MyComp22;
