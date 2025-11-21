import React, { useEffect, useState } from "react";

const Form = () => {
  const [users, setUsers] = useState([]);     // API se aane wala data
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [editId, setEditId] = useState(null);

  // 1️⃣ FETCH Users from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

  // 2️⃣ CREATE User
  const handleCreate = (e) => {
    e.preventDefault();

    const user = { name, email, phone };

    fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    })
      .then((res) => res.json())
      .then((newUser) => {
        setUsers([...users, { ...newUser, id: users.length + 1 }]);
        clearForm();
      });
  };

  // 3️⃣ SET EDIT MODE
  const handleEdit = (user) => {
    setEditId(user.id);
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
  };

  // 4️⃣ UPDATE User
  const handleUpdate = () => {
    const updatedUser = { name, email, phone };

    fetch(`https://jsonplaceholder.typicode.com/users/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedUser),
    })
      .then((res) => res.json())
      .then(() => {
        setUsers(
          users.map((u) => (u.id === editId ? { ...u, ...updatedUser } : u))
        );
        clearForm();
        setEditId(null);
      });
  };

  // 5️⃣ DELETE User
  const handleDelete = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setUsers(users.filter((u) => u.id !== id));
      });
  };

  const clearForm = () => {
    setName("");
    setEmail("");
    setPhone("");
  };

  return (
    <div className="form-container">

      <h2>User Management (CRUD)</h2>

      <form>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Phone:</label>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {editId ? (
          <button className="btn btn-info" onClick={handleUpdate}>
            Update User
          </button>
        ) : (
          <button className="btn btn-primary" onClick={handleCreate}>
            Create User
          </button>
        )}

        <button className="btn btn-warning" type="reset" onClick={clearForm}>
          Clear
        </button>
      </form>

      <br />

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>

              <td>
                <button
                  onClick={() => handleEdit(user)}
                  className="btn btn-success"
                >
                  Edit
                </button>
              </td>

              <td>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="btn btn-danger"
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

export default Form;
