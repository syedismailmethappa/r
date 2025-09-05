
import './App.css'
import First from './page/First/First'
import Second from './page/Second/Second'
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom'
function App() {
 

  return (
    <>
      {/* <First />
      <Second /> */}
      <Router>
        <nav>
          <ul>
            <li className='list-unstyled' style={{ backgroundColor: 'lightblue', padding: '10px', borderRadius: '10px'}}>
              <Link to="/">First</Link>
            </li>
            <li className='m-3 list-unstyled' style={{ backgroundColor: 'lightblue', padding: '10px', borderRadius: '10px' }}>
              <Link to="/second">Second</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<First />} />
          <Route path="/second" element={<Second />} />
        </Routes>
      </Router>
    </>
  )
}



export default App
