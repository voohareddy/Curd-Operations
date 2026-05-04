import React, { useState } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
function Login() {
   const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    username: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try{
  const res = await axios.post("http://localhost:5000/api/login", userDetails);
    console.log(res); 
    if(res.status ==200){
      localStorage.setItem("TOKEN", res.data.token);
      navigate("/dashbord")
    }
    }catch(error){
console.log("Failed to login", error);
    }
  };
  return (
    <div className="d-flex justify-content-center pt-5">
      <div className="bg-white px-4 py-3 rounded shadow-sm login">
        <form onSubmit={handleSubmit}>
          <div className="text-center">
            {" "}
            <h3>Login Page</h3>
          </div>
          <div className="form-outline mb-4">
            <label className="form-label mb-0">Username</label>
            <input
              type="text"
              className="form-control"
              name="username"
              value={userDetails.username}
              onChange={handleChange}
            />
          </div>

          <div className="form-outline mb-4">
            <label className="form-label mb-0">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={userDetails.Password}
              onChange={handleChange}
            />
          </div>

          <div className="row mb-4">
            <div className="col d-flex justify-content-center">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  value=""
                  checked
                />
                <label className="form-check-label"> Remember me </label>
              </div>
            </div>

            <div className="col">
              <a href="#!">Forgot password?</a>
            </div>
          </div>
          <div className="text-center">
            {" "}
            <button type="submit" className="btn btn-primary w-100 mb-4">
              Sign in
            </button>
          </div>

          <div className="text-center">
            <p className="mb-0">
              Not a member? <a href="#!">Register</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
export default Login;
