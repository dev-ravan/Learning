import { Routes,Route } from "react-router-dom";
import Login from "./pages/Login";
import Users from "./pages/Users";
import Details from "./pages/Details";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/users" element={<Users/>}/>
      <Route path="/users/:id" element={<Details/>}/>
    </Routes>
  );
}

export default App;