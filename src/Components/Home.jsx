import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-gray-100 flex flex-col items-center px-4 py-4">
      <h1 className="text-4xl font-bold text-gray-700 mb-3 text-center">
        User Management App
      </h1>
      <p className="text-gray-600 text-lg mb-10 text-center">
        Manage users easily — view, create, edit, and explore.
      </p>

     <div className="flex flex-wrap justify-evenly gap-4 w-full max-w-5xl">
  <Link to="/users" className="flex-1 min-w-[250px] max-w-xs">
    <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer">
      <h2 className="text-xl font-semibold text-blue-600 mb-2">Users List</h2>
      <p className="text-gray-600">View all users and explore details.</p>
    </div>
  </Link>

  <Link to="/create-user" className="flex-1 min-w-[250px] max-w-xs">
    <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer">
      <h2 className="text-xl font-semibold text-green-600 mb-2">Create User</h2>
      <p className="text-gray-600">Add a new user to the system.</p>
    </div>
  </Link>
</div>

    </div>
  );
};

export default Home;
