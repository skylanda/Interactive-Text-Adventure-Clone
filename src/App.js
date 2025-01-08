// import SignIn from "./components/auth/SignIn";
// import SignUp from "./components/auth/SignUp";
//
// function App(){
//   return (
//     <div className="App">
//          <SignIn />
//         <SignUp/>
//       </div>
//   );
// }
//
// export default App
// import { BrowserRouter as Router, Route } from 'react-router-dom';
// import SignUp from './components/auth/SignUp';
//
// function App() {
//   return (
//     <Router>
//       <Route path="/signUp" component={SignUp} />
//     </Router>
//   );
// }
//
// export default App;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SignUp from './components/auth/SignUp';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/signUp" element={<SignUp />} />
      </Routes>
    </Router>
  );
}

export default App;
