import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const EditUser = ({ users, setUsers }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    const user = users.find(u => u.id === parseInt(id));
    if (user) setFormData({ name: user.name, email: user.email, phone: user.phone });
  }, [id, users]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    fetch(`https://cors-anywhere.herokuapp.com/https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then(res => res.json())
      .then(data => {
        alert("User updated (simulated)!");
        setUsers(users.map(u => (u.id === parseInt(id) ? { ...u, ...formData } : u)));
        navigate("/users");
      });
  };

  return (
    <div className="flex flex-col items-center px-4 py-10 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">Edit User</h1>
      <form className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md" onSubmit={handleSubmit}>
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name"
          className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" required />
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email"
          className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" required />
        <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone"
          className="w-full p-2 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" required />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 transition">
          Update User
        </button>
      </form>
    </div>
  );
};

export default EditUser;
