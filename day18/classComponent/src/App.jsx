import React, { Component } from "react";
import Comp1 from "./Components/Comp1";

class App extends React.Component {
  render() {
    const styles = {
      display: "flex",
      justifyContent: "center",
      gap: "10px",
    };

    return (
      <div style={styles}>
        <Comp1
          topic="Vijaya Lakshmi Pandit"
          description="Vijaya Lakshmi Pandit was one of the most prominent lady freedom fighters of India. She was born into a wealthy and influential family in Uttar Pradesh, and she was educated in England and Switzerland. She returned to India after her studies, and she became involved in the Indian independence movement."
        />
        <Comp1
          
          topic="Rani Lakshmi Bai"
          description="She was one of the most prominent leaders of the Indian Rebellion of 1857 and became an icon of resistance to the British Raj for Indian nationalists. Her father was a learned Brahmin who taught her to read and write at a young age. When she was just eight years old, she was married off to the much older Raja Gangadhar Rao Newalkar, the ruler of Jhansi............."
        />

        <Comp1
          topic="Sarojni Naidu "
          description="Became the first woman Governor of an Indian state (Uttar Pradesh) after independence.Also known by the sobriquet the Nightingale of India, Sarojni Naidu was one prominent female freedom fighters of India and an exceptional poet. She was born in Hyderabad to Aghorenath Chattopadhyay, a scientist, and Baradasundari Devi, a Bengali poetess. "
        />
      </div>
    );
  }
}

export default App;
