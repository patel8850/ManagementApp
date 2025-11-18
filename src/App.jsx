import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./Components/Home";
import Users from "./Components/Users";
import CreateUser from "./Components/CreateUser";
import UserDetails from "./Components/UserDetails";
import EditUser from "./Components/EditUser";

function App() {
  const [users, setUsers] = useState([]);

  // Fetch users once
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <Router>
      {/* Home always on top */}
      <Home />

      <Routes>
        <Route path="/users" element={<Users users={users} setUsers={setUsers} />} />
        <Route path="/create-user" element={<CreateUser users={users} setUsers={setUsers} />} />
        <Route path="/users/:id" element={<UserDetails />} />
        <Route path="/edit-user/:id" element={<EditUser users={users} setUsers={setUsers} />} />
      </Routes>
    </Router>
  );
}

export default App;
