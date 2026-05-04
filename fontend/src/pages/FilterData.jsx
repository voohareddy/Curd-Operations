import React, { useEffect, useState } from "react";
import axios from "axios";
function FilterData(){
    const [user, setUser] = useState([]);
    const [serach, setSearch] = useState("");
useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users")
    .then((res)=>{setUser(res.data)})
},[]);

const filterData = user.filter((item)=>{
return item.name.toLowerCase().includes(serach.toLowerCase())
})


console.log("filterData**********", filterData)
     
    return(
        <div className="container">
        <h2>Filter Data from Tabel</h2>
        <input type="text" className="form-control" value={serach} onChange={(e)=>{setSearch(e.target.value)}} />
       <table className="table border mt-4">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            
                {filterData.map((user)=>(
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
export default FilterData;