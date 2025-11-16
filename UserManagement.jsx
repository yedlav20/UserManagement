import { useState } from "react";

export default function UserManagement() {
  const [users, setUsers] = useState([
    { id: 1, name: "Manoj", role: "Trainer", email: "manoj@example.com" },
    { id: 2, name: "Vinay", role: "Member", email: "vinay@example.com" },
  ]);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [lastAdded, setLastAdded] = useState(null);

  function handleAddUser() {
    if (!name || !role || !email) {
      alert("Please fill all fields");
      return;
    }

    const newUser = {
      id: users.length + 1,
      name,
      role,
      email,
    };

    setUsers([...users, newUser]);
    setLastAdded(newUser);

    setName("");
    setRole("");
    setEmail("");
  }

  function handleDelete(id) {
    setUsers(users.filter((u) => u.id !== id));
    if (lastAdded && lastAdded.id === id) {
      setLastAdded(null);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "180px",

        // 🌟 Custom background: gradient + transparent gym logo
        background: `
          linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
          url('https://pngimg.com/uploads/gym/gym_PNG101483.png')
        `,
        backgroundSize: "450px",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center top",
        backgroundColor: "#0d1b2a", // subtle dark navy
      }}
    >
      <h2 style={{ color: "white", marginBottom: "20px" }}>User Management</h2>

      {/* Add User Form */}
      <div style={{ marginBottom: "20px" }}>
        <h3>Add User</h3>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <button onClick={handleAddUser}>Add User</button>
      </div>

      {/* User Table */}
      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          textAlign: "center",
          background: "white",
          color: "black",
        }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Email</th>
            <th>Remove</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.role}</td>
              <td>{user.email}</td>
              <td>
                <button
                  style={{ background: "red", color: "white" }}
                  onClick={() => handleDelete(user.id)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Last Added User Card */}
      {lastAdded && (
        <div
          style={{
            marginTop: "25px",
            padding: "20px",
            border: "2px solid white",
            borderRadius: "8px",
            width: "260px",
            textAlign: "center",
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(5px)",
          }}
        >
          <h3 style={{ color: "white" }}>New User Added</h3>
          <p>
            <strong>Name:</strong> {lastAdded.name}
          </p>
          <p>
            <strong>Role:</strong> {lastAdded.role}
          </p>
          <p>
            <strong>Email:</strong> {lastAdded.email}
          </p>
        </div>
      )}
    </div>
  );
}