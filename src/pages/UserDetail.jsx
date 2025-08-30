 


import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "../components/Loader.jsx";

/**
 * @typedef {import("../types").User} User
 */

function UserDetail() {
  const { id } = useParams();

  /** @type {[User|null, Function]} */
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch user");
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loader message="Fetching user..." />;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!user) return <p>User not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <Link to="/">← Back</Link>
    </div>
  );
}

export default UserDetail;
