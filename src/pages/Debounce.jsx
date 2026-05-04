import React, { useEffect, useState } from "react";
import axios from "axios";
function Debounce() {
  const [user, setUser] = useState([]);
  const [serach, setSearch] = useState("");

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((res) => {
      setUser(res.data);
    });
  }, []);

  useEffect(() => {
    const debounce = setTimeout(() => {
      axios.get(`https://jsonplaceholder.typicode.com/users?name_like=${serach}`).then((res) => {
        setUser(res.data);
        // console.log(user)
      });
    }, 5000);
    return () => {
      clearTimeout(debounce);
    };
  }, [serach]);

  return (
    <div className="container">
      <h1>Debounce from Table</h1>
      <input
        type="text"
        className="form-control"
        value={serach}
        onChange={(e) => setSearch(e.target.value)}
      />
      <table className="table mt-2 border">
        <thead>
          <tr>
            <th>Sr. No</th>
            <th>Name</th>
            <th>UserName</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {user.map((user, index) => (
            <tr key={user.name}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Debounce;
