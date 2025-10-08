import './App.css';
import Calendar from './components/Calendar'

const App = () => {

  return (
    <div className="App">
      <h1>The CS Grind</h1>
      <h2>A peek into a week as a third-year UIUC CS major!</h2>
      <Calendar />
    </div>
  )
}

export default App