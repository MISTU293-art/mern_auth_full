import { Link } from "react-router-dom";
import Navbar from "../pages/Navbar";

const PageNotFound = () => {
  return (
    <>
      <Navbar />
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div className="card text-center p-5 shadow-sm">
          <h1 className="mb-3">Page Not Found</h1>
          <Link to="/" className="btn btn-primary px-4">
            Home
          </Link>
        </div>
      </div>
    </>
  );
};

export default PageNotFound;
