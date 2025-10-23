import React, { Component } from 'react'

export default class Updating extends Component {

    constructor(){
        super();
        this.state={
            num: 0,
        };
    }

    static getDerivedStateFromProps(props){
            console.log("getDerivedStateFromProps Called");
            return null;
            
        }

        shouldComponentUpdate(){
            console.log("shouldComponentUpdate Calles");
            return true;
            
        }

        getSnapshotBeforeUdate(prevProps,prevState){
            console.log(prevProps,prevState);
            console.log("getSnapshotBeforeUdate Called");
            return"abc";
            
            

        }

        componentDidUpdate(prevProps,prevState,snapshot){
            console.log(prevProps,prevState,snapshot);
            console.log("componentDidUpdate Called");
            
            

        }

        increament =()=>this.setState({num: this.state.num +2});

  render() {
    console.log("Render Called");
    
    return (
      <div>
        <p>Number:{this.state.num}</p>
        <button onClick={this.increament}>Incr</button>
      </div>
    )
  }
}
