import api from '../apis/axios.js'
import { useNavigate } from 'react-router-dom';
const Logout = () => {
    const navigate= useNavigate()
    async function logOut() {
        try{
           await api.post("/logout");
            alert("logout SuccessFully");

        }
        finally{
            navigate("/",{replace:true})
        }
    }
  return (
    <>
      <div className="conatiner">
        <button className="btn btn-danger" onClick={logOut}>LogOut</button>
      </div>
    </>
  );
};

export default Logout;
