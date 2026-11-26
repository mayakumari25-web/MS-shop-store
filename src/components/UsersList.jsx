import { useState, useEffect } from "react";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://fakestoreapi.com/users");
      if (!res.ok) throw new Error("Users fetch karne mein error aaya!");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const fullName = `${user.name.firstname} ${user.name.lastname}`.toLowerCase();
    return (
      fullName.includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  if (loading) return <h2>⏳ Users load ho rahe hain...</h2>;

  if (error) {
    return (
      <div style={{ color: "red" }}>
        <p>⚠️ Error: {error}</p>
        <button onClick={fetchUsers}>Dobara Try Karein</button>
      </div>
    );
  }

  return (
    <div>
      <h2>👥 FakeStore Users</h2>
      <input
        type="text"
        placeholder="Name ya email se search karein..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "15px", padding: "6px" }}
      />

      {filteredUsers.length === 0 ? (
        <p>Koi user nahi mila.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "8px" }}
            >
              <h4>
                {user.name.firstname} {user.name.lastname} (@{user.username})
              </h4>
              <p>📧 {user.email}</p>
              <p>📍 {user.address.city}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}