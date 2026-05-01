import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="header">
      <h3>Header</h3>
      <div>
        <Link to="/">Signup</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </div>
  );
}

export default Header;