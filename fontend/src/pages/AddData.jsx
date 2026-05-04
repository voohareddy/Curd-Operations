import React, { use, useEffect, useState } from "react";
import axios from "axios";

function AddData() {
  const [todo, setTodo] = useState([]);
  const [data, setData] = useState("");
  const [add, setAdd] = useState("");
  useEffect(() => {
    axios.get("http://localhost:5000/users").then((res) => {
      console.log(res);
    });
  }, []);

  const addUser = () => {
        axios.post("http://localhost:5000/users", {
        name: "mahesh",
        age: 35,
        address: "bgr",
    });
  };
  return (
    <div className="container">
      <h1>Adding data to List</h1>
      <button onClick={()=>addUser()}>Add User</button>
    </div>
  );
}
export default AddData;
