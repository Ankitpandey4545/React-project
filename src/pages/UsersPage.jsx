 


// import React, { useEffect, useState } from "react";
// import Loader from "../components/Loader";
// import "../App.css"; // ensure CSS imported

// const UsersPage = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");

//   // Fetch users
//   const fetchUsers = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch("https://jsonplaceholder.typicode.com/users");
//       if (!res.ok) throw new Error("Failed to fetch users");
//       const data = await res.json();
//       setUsers(data);
//       setError(null);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // Add User
//   const handleAdd = () => {
//     if (!name || !email || !phone) {
//       alert("Please fill all fields");
//       return;
//     }
//     const newUser = {
//       id: Date.now(),
//       name,
//       email,
//       phone,
//     };
//     setUsers([newUser, ...users]);
//     setName("");
//     setEmail("");
//     setPhone("");
//   };

//   // Delete User
//   const handleDelete = (id) => {
//     const filtered = users.filter((user) => user.id !== id);
//     setUsers(filtered);
//   };

//   // Edit User
//   const handleEdit = (id) => {
//     const user = users.find((u) => u.id === id);
//     const newName = prompt("Edit Name:", user.name);
//     const newEmail = prompt("Edit Email:", user.email);
//     const newPhone = prompt("Edit Phone:", user.phone);
//     if (newName && newEmail && newPhone) {
//       const updated = users.map((u) =>
//         u.id === id ? { ...u, name: newName, email: newEmail, phone: newPhone } : u
//       );
//       setUsers(updated);
//     }
//   };

//   if (loading) return <Loader />;
//   if (error) return <p style={{ color: "red" }}>⚠️ {error}</p>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>User Management</h1>

//       {/* Add User Form */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           flexWrap: "wrap",
//           gap: "8px",
//           marginBottom: "20px",
//         }}
//       >
//         <input
//           type="text"
//           placeholder="Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="text"
//           placeholder="Phone"
//           value={phone}
//           onChange={(e) => setPhone(e.target.value)}
//         />
//         <button className="add" onClick={handleAdd}>
//           Add User
//         </button>
//       </div>

//       {/* Users Table */}
//       <table>
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((u) => (
//             <tr key={u.id}>
//               <td>{u.name}</td>
//               <td>{u.email}</td>
//               <td>{u.phone}</td>
//               <td>
//                 <button className="edit" onClick={() => handleEdit(u.id)}>
//                   Edit
//                 </button>
//                 <button className="delete" onClick={() => handleDelete(u.id)}>
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default UsersPage;

import { useEffect, useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader.jsx";

/**
 * @typedef {import("../types").User} User
 */

function UsersPage() {
  /** @type {[User[], Function]} */
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  /** @type {[User|null, Function]} */
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingUser) {
      const updatedUser = { ...editingUser, name, email, phone };
      fetch(`https://jsonplaceholder.typicode.com/users/${editingUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      })
        .then(() => {
          setUsers(users.map((u) => (u.id === editingUser.id ? updatedUser : u)));
          setEditingUser(null);
          setName("");
          setEmail("");
          setPhone("");
        })
        .catch((err) => setError(err.message));
    } else {
      const newUser = {
        id: users.length + 1,
        name,
        email,
        phone,
      };
      fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      })
        .then(() => {
          setUsers([...users, newUser]);
          setName("");
          setEmail("");
          setPhone("");
        })
        .catch((err) => setError(err.message));
    }
  };

  const handleDelete = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    })
      .then(() => setUsers(users.filter((u) => u.id !== id)))
      .catch((err) => setError(err.message));
  };

  if (loading) return <Loader message="Fetching users..." />;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{editingUser ? "Edit User" : "Create User"}</h2>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" required />
        <button type="submit">{editingUser ? "Update" : "Add"}</button>
      </form>

      <h2>Users</h2>
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td><Link to={`/user/${u.id}`}>{u.name}</Link></td>
              <td>{u.email}</td>
              <td>{u.phone}</td>
              <td>
                <button onClick={() => {
                  setEditingUser(u);
                  setName(u.name);
                  setEmail(u.email);
                  setPhone(u.phone);
                }}>Edit</button>
                <button onClick={() => handleDelete(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersPage;
