import Navbar from "./Navbar";
import api from "../apis/axios.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const RegisterUser = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const res = await api.post("/register", {
        email: email,
        password: password,
      });
      setSuccess(res.data.message);
      alert("User Registered SuccessFully")
      navigate("/");
    } catch (err) {
      console.log("Error:", err);
      setError(err.response?.data?.message || "Something Went Wrong");
    }
  }
  return (
    <>
      <Navbar />
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div
          className="card p-5 shadow-sm"
          style={{ width: "100%", maxWidth: "420px" }}
        >
          <h2 className="text-center text-primary mb-4">Register User</h2>
          {error && <div className="alert alert-danger">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="loginEmail" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="loginEmail"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="loginPassword" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="loginPassword"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="btn btn-primary w-100" type="submit">
              Register
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default RegisterUser;
