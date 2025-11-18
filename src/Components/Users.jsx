import { Link } from "react-router-dom";

const Users = ({ users, setUsers }) => {
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { method: "DELETE" })
        .then(res => {
          if (res.ok) {
            alert("User deleted (simulated)!");
            setUsers(users.filter(user => user.id !== id));
          }
        })
        .catch(err => console.log(err));
    }
  };

  if (!users || users.length === 0) {
    return <div className="p-6 text-center text-gray-600">No users found.</div>;
  }

  return (
    <div className="p-6 overflow-x-auto">
      <h1 className="text-2xl font-bold mb-4">Users List</h1>
      <table className="min-w-full border border-gray-300">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Phone</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} className="border-b">
              <td className="p-2">{user.id}</td>
              <td className="p-2">{user.name}</td>
              <td className="p-2">{user.email}</td>
              <td className="p-2">{user.phone}</td>
              <td className="p-2 flex gap-2 flex-wrap">
                <Link to={`/edit-user/${user.id}`} className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500">
                  Edit
                </Link>
                <Link to={`/users/${user.id}`} className="bg-green-400 px-3 py-1 rounded hover:bg-green-500">
                  Details
                </Link>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="bg-red-500 px-3 py-1 rounded text-white hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
