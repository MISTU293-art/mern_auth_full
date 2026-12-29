import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apis/axios.js";
import Logout from "./Logout.jsx";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function loadUser() {
      try {
        const res = await api.get("/me");
        if (active) {
          setUser(res.data.user || res.data);
        }
      } catch (err) {
        console.error("Failed to load user:", err);
        if (active) {
          navigate("/login", { replace: true });
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      active = false;
    };
  }, [navigate]);

 

  if (loading) {
    return <div className="container mt-5 text-center">Loading...</div>;
  }

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm">
        <div className="d-flex justify-content-between align-items-center">
          <h2>Dashboard</h2>
         <Logout/>
        </div>
        <hr />
        <p className="mb-1">
          <strong>Email:</strong> {user?.email}
        </p>
        {user?.accessToken && (
          <p className="mb-0">
            <strong>Name:</strong> {user.accessToken}
          </p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
