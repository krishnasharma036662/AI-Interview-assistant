import { Routes ,Route} from 'react-router-dom'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'

export const serverurl = "http://localhost:3000"

function App() {


  return (
    <div>
     <Routes>
       <Route path='/' element={<Home/>}/>
        <Route path='/auth' element={<Auth/>}/>
     </Routes>
    </div>
  )
}

export default App
