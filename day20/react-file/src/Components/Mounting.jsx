import React, { Component } from 'react'

export default class Mounting extends Component {
   
    constructor(props){
        super(props);
        this.state={
            msg:this.props.data,


        };

          console.log ("Constructor Called");
    }

   

        static getDerivedStateFromProps(props){
            console.log("getDerivedStateFromProps Called");
            return null;
            
        }

        componentDidMount(){
            console.log("componentDidMount Called");
            
        }

        
        

  render() {
    console.log("Render Called");
    
    return (
      <div>
        <h1>{this.state.msg}</h1>
      </div>
    )
  }
}
