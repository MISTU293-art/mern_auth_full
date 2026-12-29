import {  useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import api from "../apis/axios.js";

export default function ProtectedRoute() {
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    let active = true;
    api
      .get("/me")
      .then(() => {
        if (active) {
          setStatus("auth");
        }
      })
      .catch(() => {
        if (active) {
          setStatus("unauth");
        }
      });
      return()=>{
        active=false;
      }
  },[]);
  if(status=="loading"){
    return <div className="text-center mt-5">Loading..</div>;
  }
  return status=="auth"?<Outlet/>:<Navigate to={"/"} replace/>
}
