import React, { Component } from "react";

export default class ToggleBtn extends Component {
  state = {
    darkmode: false,
  };

  toggleMode = () => {
    this.setState(
      (prevState) => (
        { darkmode: !prevState.darkmode },
        () => {
          document.body.style.backgroundColor = this.state.darkmode ? "black" : "white";
          document.body.style.color ? "white" : "black";
        }
      )
    );
  };

  styleContainer = {
    box: {
      width: "350px",
      padding: "15px",
      margin: "150px auto",
      textAlign: "center",
      backgroundColor: "transparent",
    },
    btn: {
      backgroundColor: "black",
      color: "white",
      padding: "10px",
      width: "60%",
      border: "none",
      borderRadius: "5px",
      fontSize: "18px",
      cursor: "pointer",
      Transition: "0.3s",
    },
  };
  render() {
    return (
      <div style={this.styleContainer.box}>
        <h1>{this.state.darkmode ? "Dark Mode 🌙" : "Light Mode ☀️"}</h1>
        <button style={this.styleContainer.btn} onClick={this.state.toggleMode}>Light Mode</button>
      </div>
    );
  }
}
