import { Component } from "react";

class Comp1 extends Component {
  render() {
    const styleBox = {
      container: {
        border: "2px solid black",
        width: "400px",
        padding: "10px",
        textAlign: "center",
      },

      heading: {
        color: "pink",
        textShadow: "0px 0px 7px black",
      },

      para: {
        color: "red",
        textShadow: "0px 0px 7px black",
      },
    };
    const { topic, description } = this.props;
    return (
      <div style={styleBox.container}>
        {/* <h1>Class Component</h1>
                <p>Class Components: These are ES6 classes that extend from React. Component or React. PureComponent . They have a render() method where you define the structure of your component's UI using JSX. Class components are used for components that need to manage state or have lifecycle methods.</p> */}

        {/* <h1>{this.props.topic}</h1>
                <p>{this.props.description}</p> */}

        {/* destructre */}
        <h1 style={styleBox.heading}>{topic}</h1>
        <p style={styleBox.para}>{description}</p>
        <button>Know more...</button>
      </div>
    );
  }
}

export default Comp1;
