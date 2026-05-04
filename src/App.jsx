import React, { Suspense, useEffect, useState } from "react";
import "./css/style.css";
// import { useSelector, useDispatch } from "react-redux";
// import { increment, decrement, reset } from "./features/counter/counterSlice";
import FetchingData from "./pages/FetchingData";
import AxiosData from "./pages/AxiosData";
import FilterData from "./pages/FilterData";
import AddData from "./pages/AddData";
import Debounce from "./pages/Debounce";
import Login from "./pages/Login";
import { Route, Routes } from "react-router-dom";
import Dashbord from "./pages/Dashbord";
import Profile from "./pages/Profile";
import Notfound from "./pages/Notfound";
import Header from "./pages/Header";
import CurdOperation from "./pages/CurdOperation";
function App() {
  // const count = useSelector((state) => state.counter.value);
  // const dispatch = useDispatch();
  const [isLogin, setisLogin] = useState(localStorage.getItem("TOKEN")? true:false );

  return (
   <>
    {isLogin ?  <Header/> : ""}
    <Routes>
   
      {isLogin ? (
        <>
          <Route path="/dashbord" element={<Dashbord />} />
          <Route path="/adddata" element={<AddData />} />
          <Route path="/axiosdata" element={<AxiosData />} />
          <Route path="/curdoperation" element={<CurdOperation />} />
          <Route path="/debounce" element={<Debounce />} />
          <Route path="/fetchingdata" element={<FetchingData />} />
          <Route path="/filterdata" element={<FilterData />} />
          <Route path="/profile" element={<Profile />} />
        </>
      ) : (
        <Route path="/" element={<Login />} />
      )}
      <Route path="*" element={<Notfound />} />
    </Routes>
  
  </>
  );
}
export default App;
