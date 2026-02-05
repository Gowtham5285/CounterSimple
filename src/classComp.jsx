import React from "react";
import "./Cls1.css";
export class Cls1 extends React.Component{
    constructor(){
        super();
        this.state={
            num:0
        }
    }
    increment(){
        this.setState({num:this.state.num+1})
    }
    decrement(){
        this.setState({num:this.state.num-1})
    }
    reset(){
        this.setState({num:this.state.num=0})
    }
render() {
  return (
    <div className="counter-container">
      <h1 className="counter-title">Count: {this.state.num}</h1>

      <div className="btn-group">
        <button className="btn increment" onClick={() => this.increment()}>
          Increment
        </button>

        <button className="btn decrement" onClick={() => this.decrement()}>
          Decrement
        </button>

        <button className="btn reset" onClick={() => this.reset()}>
          Reset
        </button>
      </div>
    </div>
  );
}

}