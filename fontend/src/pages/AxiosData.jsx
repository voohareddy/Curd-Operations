import React, { useEffect, useState } from "react";
import axios from "axios";
function AxiosData(){
    const [user, setUser] = useState([]);
useEffect(()=>{
 axios.get("https://jsonplaceholder.typicode.com/users")
 .then((res)=>{setUser(res.data)})
},[]);

     
    return(
        <div className="container">
        <h2>Fetching Data from Axios</h2>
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
export default AxiosData;