import axios from "axios";
import React, {useEffect} from "react";
import { Link, useNavigate } from "react-router-dom";
function Header(){
  const navigate = useNavigate();
    const handelLogout = async ()=>{
      const res = await axios.post("http://localhost:5000/api/logout")
       
      if(res.status===200){
        localStorage.removeItem("TOKEN");
        navigate("/");
      }
    }
    return(
        <div className="container-fluid">
    <header className="d-flex flex-wrap align-items-center justify-content-md-between py-3 mb-4 border-bottom">
     
      <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
        <li>
          <Link to="/dashbord" className="nav-Link px-2 Link-secondary">Dashbord</Link> </li>
        <li><Link to="/profile" className="nav-Link px-2 Link-dark">Profile</Link></li>
        <li><Link to="/fetchingdata" className="nav-Link px-2 Link-dark">Fetch</Link></li>
        <li><Link to="/axiosdata" className="nav-Link px-2 Link-dark">Axios</Link></li>
        <li><Link to="/adddata" className="nav-Link px-2 Link-dark">Add Data</Link></li>
        <li><Link to="/debounce" className="nav-Link px-2 Link-dark">Debounce</Link></li>
        <li><Link to="/filterdata" className="nav-Link px-2 Link-dark">Filter</Link></li>
        <li><Link to="/curdoperation" className="nav-Link px-2 Link-dark">CurdOperation</Link></li>
      </ul>

      <div className="col-md-3 text-end">
        <button type="button" className="btn btn-outline-primary me-2" onClick={()=>{handelLogout()}}>Logout</button>
      </div>
    </header>
  </div>
    )
}
export default Header;