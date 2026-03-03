// import AddToCart from "./AddToCart";
// import { Link } from "react-router-dom";

// const Header = () => {
//   return (
//     <header className="header">
//       <div className="logo">MyShop</div>

//       <nav className="nav-links">
//         {/* <Link to="/">Home</Link> */}
//         <Link to="/">Products</Link>
//         <Link to="/login">Login</Link>
//       </nav>

//       <AddToCart />
//     </header>
//   );
// };

// export default Header;
import AddToCart from "./AddToCart";
import { Link , useNavigate} from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { useEffect, useState } from "react";

const Header = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) {
      setUser(JSON.parse(loggedUser));
    }
  }, []);

  return (
    <header className="header">
      <div className="logo">MyShop</div>

      <nav className="nav-links">
        <Link to="/">Products</Link>
      </nav>

      <div className="right-section">

  {user ? (
    // If logged in → go to profile
    <Link to="/profile" className="profile-link">
      <FaUserCircle size={26} />
      <span>{user.name}</span>
    </Link>
  ) : (
    // If NOT logged in → go to login
    <Link to="/login" className="profile-link">
      <FaUserCircle size={26} />
      <span>Login</span>
    </Link>
  )}

  <AddToCart />

</div>
    </header>
  );
};

export default Header;