import React from 'react'

 class MyComp1 extends  React.Component {
//   state={
//     msg: this.props.greet,
//   };

  constructor(props){
    super(props);

    this.state={
        msg:this.props.greet,
    };
  }
  changeState =()=> this.setState({msg:"Good Night"});

  render() {
    return (
      <div>
        <h1>{this.state.msg}</h1>
        <button onClick={this.changeState}>Change Msg</button>
      </div>
    );
  }
}

export default MyComp1
