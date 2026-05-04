import React, { useEffect, useState } from "react";

function FetchingData(){
    const [user, setUser] = useState([]);
useEffect(()=>{
fetch("https://jsonplaceholder.typicode.com/users")
        .then(res=>res.json())
        .then(data=>{setUser(data)})
},[]);

     
    return(
        <div className="container">
        <h2>Fetching Data from Fetch Method</h2>
       <table className="table border">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            
                {user.map((user)=>(
                    <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    </tr>
                ))}
            
        </tbody>
       </table>
        </div>
    )
}
export default FetchingData;