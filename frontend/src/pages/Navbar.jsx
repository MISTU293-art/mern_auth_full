import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-light bg-light border">
        <div className="container-fluid">
          <a className="navbar-brand fs-3">MERN AUTH</a>
          <div className="d-flex">
            <Link className="nav-item px-4 fs-3 text-decoration-none" to="/">Login</Link>
            <Link className="nav-item px-4 fs-3 text-decoration-none" to="/register">Register</Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
