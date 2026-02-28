import React, { Component } from "react";
import "./ColorSwitcher.css";

class ColorSwitcher extends Component {
  state = {
    color: "red"
  };

  toggleColor = () => {
    this.setState({
      color: this.state.color === "red" ? "blue" : "red"
    });
  };

  render() {
    return (
      <div className="color-container">
        <h2 className={this.state.color}>
          {this.state.color === "red" ? "Червоний" : "Синій"}
        </h2>
        <button onClick={this.toggleColor}>Змінити колір</button>
      </div>
    );
  }
}

export default ColorSwitcher;
