import React, { useEffect, useState } from "react";
function Filter() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
const hadleChange = (e) =>{
  const {name, value} = e.target;
  console.log("name", name);
   console.log("value", value);
   if(name === "title"){
    setTitle(value);
   }else{
    setBody(value)
   }
   

}
 
  return (
    <div className="container mt-5">
      <h1>Add Post</h1>
      <form>
        <div className="mb-2">
          <label>Title</label>
        <input type="text" className="form-control" value={title} name="title" onChange={(e)=>{
          hadleChange(e)
        }}/>
        </div>
        <div className="mb-2">
          <label>Body</label>
        <input type="text" className="form-control" value={body} name="body" onChange={(e)=>{
          hadleChange(e)
        }} />
        </div>
        <button className="btn btn-primary">Submit</button>
      </form>
      <h2>Curd Operstions</h2>
      {/* <table className="border table rounded">
        <thead>
          <tr>
            <th>Sr.No</th>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {user.map((u, index) => (
            <tr key={u.id}>
              <td>{index+1}</td>
              <td>{u.id}</td>
              <td>{u.title}</td>
              <td>{u.body}</td>
              <td>
                <button
                  className="btn btn-secondary me-1"
                  onClick={(e) => {
                    hadleEdit(u.id);
                  }}
                >
                  Edit
                </button>
                <button className="btn btn-info me-1">View</button>
                <button
                  className="btn btn-danger me-1"
                  onClick={(e) => {
                    handleDelete(u.id);
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table> */}
    </div>
  );
}
export default Filter;
