
// import Login from "./Login"
// // import './App.css'

// function App() {
  

//   return (
//     <>
//       <Login />

//     </>
//   )
// }

// export default App

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Welcome from './pages/Welcome'


export default function App(){
return (
<BrowserRouter>
<nav className="nav">
<Link to="/login">Login</Link>
<Link to="/signup">Sign up</Link>
{/* <Link to="/welcome">Welcome</Link> */}
</nav>


<Routes>
<Route path="/" element={<Login/>} />
<Route path="/login" element={<Login/>} />
<Route path="/signup" element={<Signup/>} />
<Route path="/welcome" element={<Welcome/>}/>
</Routes>
</BrowserRouter>
)
}