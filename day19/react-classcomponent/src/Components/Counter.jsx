import { Component } from "react";

class Counter extends Component {
  state = {
    count: 0,
  };

  styleContainer = {
    box: {
      boxShadow: "0px 0px 5px black",
      width: "350px",
      padding: "15px",
      borderRadius: "10px",
      margin: "100px auto",
      textAlign: "center",
    },
    btn: {
      backgroundColor: "black",
      color: "white",
      padding: "8px",
      width: "44%",
      margin: "10px",
      border: "none",
      borderRadius: "5px",
      fontSize: "18px",
      cursor: "pointer",
    },
  };

  incr = () => this.setState({ count: this.state.count + 1 });
  decr = () => this.setState({ count: this.state.count - 1 });
  reset = () => this.setState({ count: 0 });

  render() {
    return (
      <div style={this.styleContainer.box}>
        <h1>Counter</h1>
        <h3>Count : {this.state.count}</h3>
        <button style={this.styleContainer.btn} onClick={this.incr}>
          Increament
        </button>
        <button style={this.styleContainer.btn} onClick={this.decr}>
          Decreament
        </button>
        <button style={this.styleContainer.btn} onClick={this.reset}>
          Reset
        </button>
      </div>
    );
  }
}
export default Counter;
