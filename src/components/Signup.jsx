import { useState, useEffect } from "react";
import Header from "./Header";
import { useDispatch } from "react-redux";
import { signup } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    if (data?.token) navigate("/profile");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("Error : All the fields are mandatory");
      setSuccess("");
      return;
    }

    if (form.password !== form.confirm) {
      setError("Error : Passwords do not match");
      setSuccess("");
      return;
    }

    const token = Math.random().toString(36).substring(2);

    const userData = {
      user: {
        name: form.name,
        email: form.email,
        password: form.password,
      },
      token,
    };

    localStorage.setItem("user", JSON.stringify(userData));
    dispatch(signup(userData));

    setError("");
    setSuccess("Successfully Signed Up!");

    setTimeout(() => navigate("/profile"), 1000);
  };

  return (
    <>
      <Header />
      <div className="container">
        <h2>Signup</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Full Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
          />

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <button type="submit">Signup</button>
        </form>
      </div>
    </>
  );
}

export default Signup;