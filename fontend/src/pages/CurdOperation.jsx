import axios from "axios";
import React, { useState, useRef, useEffect } from "react";
import Modal from "../componts/modal";

function CurdOperation() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editModal, setShowEditMOdal] = useState(false);
  const [userData, setUserData] = useState([]);
  const [editData, setEditData] = useState({});
  const [deleteData, setDeleteData] = useState({});
  const [showViewModal, setShowviewModal] = useState(false);
  const [viewData, setViewData] = useState({});
  const [addData, setAddData] = useState({
    name: "",
    username: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (showAddModal) {
      setAddData((prev) => ({
        ...prev,
        [name]: value,
      }));
    } else {
      setEditData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };
  const getUser = () => {
    axios.get("http://localhost:5000/users").then((res) => {
      setUserData(res.data);
    });
  };
  useEffect(() => {
    getUser();
  }, []);
  const handleViewSubmit = ()=>{

    {showViewModal}
  }
const handleDelete = async(e, id)=>{
    e.preventDefault();
 console.log(editData);
    try {
      const response = await axios.delete(`http://localhost:5000/users/${id}`);
      console.log("response", response);
      if (response.status === 200) {
        console.log("User Delete successfully");
      getUser();
      }
    } catch (error) {
      console.log("user Delete not added.");
    }
};

  const handleEdiSubmit = async(e) => {
        e.preventDefault();
    console.log(editData);

    try {
      const response = await axios.put(`http://localhost:5000/users/${editData.id}`, editData);
      console.log("response", response);
      if (response.status === 200) {
        console.log("User added successfully");
        setShowEditMOdal(false);
        getUser();
      }
    } catch (error) {
      console.log("user details not added.");
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    console.log(addData);

    try {
      const response = await axios.post("http://localhost:5000/users", addData);
      console.log("response", response);
      if (response.status === 201) {
        console.log("User added successfully");
        setShowAddModal(false);
        getUser();
      }
    } catch (error) {
      console.log("user details not added.");
    }
  };
  return (
    <div className="container">
      <div className="d-flex justify-content-between my-2">
        <h2>Curd Operations</h2>
        <button
          className="btn btn-primary"
         
          onClick={() =>{
            setAddData({
              name:"",
              username:"",
              email:"",
            });
            setShowAddModal(true)
          }}
        >
          Add
        </button>
      </div>
      <table className="table border">
        <thead>
          <tr>
            <th>Sr.NO</th>
            <th>ID</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {userData.map((item, index) => (
            <tr key={item.id}>
              <td>{index+1}</td>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.username}</td>
              <td>{item.email}</td>
              <td>
                <button
                  className="btn btn-secondary me-2"
                  onClick={() => {
                    setEditData(item);
                    setShowEditMOdal(true);
                  }}
                >
                  Edit
                </button>
                <button className="btn btn-info me-2"
                onClick={()=>{
                  setViewData(item);
                  setShowviewModal(true);
                }}
                >View</button>
                <button className="btn btn-danger"
                onClick={(e)=>{handleDelete(e, item.id)}}
                >Delete</button>
              </td>
            </tr>
          ))}
         
        </tbody>
      </table>

      <Modal
        show={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          //   resetAddForm();
        }}
        title="Add User Details"
        onSave={handleAddSubmit}
        saveText="Submit"
      >
        <form>
          <div className="mb-2">
            <label className="form-label mb-0">Name *</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={addData.name}
              onChange={(e) => handleChange(e, setAddData)}
              required
            />
          </div>
          <div className="mb-2">
            <label className="form-label mb-0">Username *</label>
            <input
              type="text"
              className="form-control"
              name="username"
              value={addData.username}
              onChange={(e) => handleChange(e, setAddData)}
              required
            />
          </div>
          <div className="mb-2">
            <label className="form-label mb-0">Email *</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={addData.email}
              onChange={(e) => handleChange(e, setAddData)}
              required
            />
          </div>
        </form>
      </Modal>
      <Modal
        show={editModal}
        onClose={() => {
          setShowEditModal(false);
          //   resetAddForm();
        }}
        title="Edi User Details"
        onSave={handleEdiSubmit}
        saveText="Submit"
      >
        <form>
          <div className="mb-2">
            <label className="form-label mb-0">Name *</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={editData.name}
              onChange={(e) => handleChange(e, setEditData)}
              required
            />
          </div>
          <div className="mb-2">
            <label className="form-label mb-0">Username *</label>
            <input
              type="text"
              className="form-control"
              name="username"
              value={editData.username}
              onChange={(e) => handleChange(e, setEditData)}
              required
            />
          </div>
          <div className="mb-2">
            <label className="form-label mb-0">Email *</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={editData.email}
              onChange={(e) => handleChange(e, setEditData)}
              required
            />
          </div>
        </form>
      </Modal>
         <Modal
        show={showViewModal}
        onClose={() => {
          setShowviewModal(false);
          //   resetAddForm();
        }}
        title="View User Details"
        onSave={handleViewSubmit}
      >
        <form>
          <div className="mb-2 d-flex gap-4">
            <label className="form-label mb-0">Name </label>
            <b>{viewData.name}</b>
          </div>
          <div className="mb-2 d-flex gap-4">
            <label className="form-label mb-0">Username </label>
            <b>{viewData.username}</b>
          </div>
          <div className="mb-2 d-flex gap-4">
            <label className="form-label mb-0">Email </label>
             <b>{viewData.email}</b>
          </div>
        </form>
      </Modal>
    </div>
  );
}
export default CurdOperation;
