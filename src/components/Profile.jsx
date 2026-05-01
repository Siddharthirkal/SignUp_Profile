import { useEffect, useState } from "react";
import Header from "./Header";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));

    if (!data?.token) {
      navigate("/");
    } else {
      setUser(data.user);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    dispatch(logout());
    navigate("/");
  };

  return (
    <>
      <Header />
      <div className="container">
        <h2>Profile</h2>

        {user && (
          <>
            <p>Full Name : {user.name}</p>
            <p>Email : {user.email}</p>
            <p>Password : {user.password}</p>
          </>
        )}

        <button onClick={handleLogout}>Logout</button>
      </div>
    </>
  );
}

export default Profile;