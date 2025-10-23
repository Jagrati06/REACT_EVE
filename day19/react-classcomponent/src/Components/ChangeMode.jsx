import React, { Component } from "react";

export default class ChangeMode extends Component {
  state = {
    darkMode: false,
  };

  // toggle mode and update <body> background
  toggleMode = () => {
    this.setState(
      (prevState) => ({ darkMode: !prevState.darkMode }),
      () => {
        document.body.style.backgroundColor = this.state.darkMode ? "black" : "white";
        document.body.style.color = this.state.darkMode ? "white" : "black";
      }
    );
  };

  // optional box just for button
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
      transition: "0.3s",
    },
  };

  render() {
    return (
      <div style={this.styleContainer.box}>
        <h2>{this.state.darkMode ? "Dark Mode 🌙" : "Light Mode ☀️"}</h2>
        <button style={this.styleContainer.btn} onClick={this.toggleMode}>
          Change Mode
        </button>
      </div>
    );
  }
}
