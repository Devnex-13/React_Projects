import './App.css'
import Clock from './components/Clock'
import ClockLine from './components/ClockLine'
import ClockName from './components/ClockName'

function App() {

  return (
    <div>
      <div className='Container'>
      <ClockName />
      <ClockLine />
      <Clock />
      </div>
    </div>
  )
}

export default App
