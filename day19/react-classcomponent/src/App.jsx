
import { Component } from 'react';
import Counter from './Components/Counter';
import ChangeMode from './Components/ChangeMode';
import ToggleBtn from './Components/ToggleBtn';

export default class App  extends Component {
  render() {
    return (
      <div>
        {/* <Counter/> */}
        {/* <ChangeMode/> */}
        <ToggleBtn/>
      </div>
    )
  }
}
