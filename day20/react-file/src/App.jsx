
import { Component } from 'react'
import MyComp1 from './Components/MyComp1'
import Mounting from './Components/Mounting'
import Updating from './Components/Updating'

export default class App extends Component {
  render() {
    return (
      <div>
        {/* <MyComp1 greet="GoodMorning"/> */}
        {/* <Mounting data="Mounting Phase"/> */}
        <Updating/>
      </div>
    )
  }
}
