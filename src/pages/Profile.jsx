import axios from "axios";
import React, {useEffect} from "react";

function Profile(){
    let token = localStorage.getItem("TOKEN");
      const getUser = () => {
        axios.get("http://localhost:5000/users",{
            headers: {
            Authorization: `Bearer ${token}`,
            },
        }).then((res) => {
          console.log(res.data);
        });
      };
      useEffect(() => {
        getUser();
      }, []);
    return(
        <div className="container">
            <h2>Welcome to my Profile</h2>
        </div>
    )
}
export default Profile;