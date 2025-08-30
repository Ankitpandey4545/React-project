 
import { Outlet, Link } from "react-router-dom";

function App() {
  return (
    <div>
      <header style={{ padding: "1rem", background: "#0b1020", color: "white" }}>
        <h1>User Management</h1>
        <nav>
          <Link to="/" style={{ marginRight: "1rem", color: "white" }}>Home</Link>
        </nav>
      </header>

      <main style={{ padding: "1rem" }}>
        <Outlet />
      </main>
    </div>
  );
}

export default App;
