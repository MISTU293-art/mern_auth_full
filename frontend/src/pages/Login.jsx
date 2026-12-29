import Navbar from "./Navbar";
import api from "../apis/axios.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
   const navigate=useNavigate()
  async function handleSubmit(e) {
   
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/login", {
        email: email,
        password: password,
      });

      setUser(res.data.user);

      
      setLoading(true);
      alert("Login Success");
      navigate("/dashboard")
    } catch (err) {
      console.log("Error:", err);
      setError(err.response?.data?.message || "Something Went Wrong");
    } finally {
      setLoading(false);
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
          <h2 className="text-center text-primary mb-4">Login</h2>
          <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger">{error}</div>}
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

            <button
              className="btn btn-primary w-100"
              type="submit"
              disabled={loading}
            >
              {loading ? "Submitting" : "Login"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
