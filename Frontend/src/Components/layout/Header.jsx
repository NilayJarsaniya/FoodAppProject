// import React from "react";
// import { Link, Route, Routes } from "react-router-dom";
// import Search from "./Search";
// import "../../App.css";

// const Header = () => {
//   return (
//     <>
//       <nav className="navbar row sticky-top">
//         {/* logo */}
//         <div className="col-12 col-md-3">
//           <Link to="/">
//             <img src="/images/logo.webp" alt="logo" className="logo" />
//           </Link>
//         </div>

//         {/* search bar and search icon */}

//         <div className="col-12 col-md-6 mt-2 mt-md-0">
//           <Routes>
//             <Route path="/" element={<Search />} />
//             <Route path="/eats/stores/search/:keyword" element={<Search />} />
//           </Routes>
//         </div>

//         {/* Login */}
//         <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">
//           {/* ml-> margin left (3unit from left) */}
//           <Link to="/cart" style={{ textDecoration: "none" }}>
//             <span className="ml-3" id="cart">
//               Cart
//             </span>
//             <span className="ml-1" id="cart_count">
//              2
//             </span>
//           </Link>
//               <Link to="/users/login" className="material-symbols-outlined web_logo" >  
//            account_circle
//               </Link>
            
         
//         </div>
//       </nav>
//     </>
//   );
// };

// export default Header;


//CHATGPT CODE

import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Search from "./Search";
import { logout } from "../../redux/actions/userActions";

import "../../App.css";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated, user } = useSelector(
    (state) => state.user
  );

  const cartItems = useSelector(
    (state) => state.cart?.cartItems || []
  );

  const showSearch =
    location.pathname === "/" ||
    location.pathname.startsWith("/eats/stores/search/");

  const logoutHandler = async () => {
    await dispatch(logout());
    navigate("/users/login");
  };

  return (
    <>
      <nav className="navbar row sticky-top">

        {/* Logo */}
        <div className="col-12 col-md-3">
          <Link to="/">
            <img
              src="/images/logo.webp"
              alt="logo"
              className="logo"
            />
          </Link>
        </div>


        {/* Search */}
        <div className="col-12 col-md-6 mt-2 mt-md-0">
          {showSearch && <Search />}
        </div>


        {/* Cart and User */}
        <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">

          <Link
            to="/cart"
            style={{ textDecoration: "none" }}
          >
            <span className="ml-3" id="cart">
              Cart
            </span>

            <span className="ml-1" id="cart_count">
              {cartItems.length}
            </span>
          </Link>


          {/* Logged In User */}
          {isAuthenticated && user ? (
            <div className="dropdown d-inline-block ml-3">

              <button
                className="btn dropdown-toggle"
                type="button"
                data-toggle="dropdown"
              >
                {user.name}
              </button>


              <div className="dropdown-menu">

                <Link
                  className="dropdown-item"
                  to="/users/me"
                >
                  Profile
                </Link>


                <Link
                  className="dropdown-item"
                  to="/users/me/update"
                >
                  Update Profile
                </Link>


                <Link
                  className="dropdown-item"
                  to="/eats/orders/me/myOrders"
                >
                  My Orders
                </Link>


                <button
                  className="dropdown-item"
                  onClick={logoutHandler}
                >
                  Logout
                </button>

              </div>
            </div>
          ) : (

            /* Logged Out User */
            <Link
              to="/users/login"
              className="material-symbols-outlined web_logo"
            >
              account_circle
            </Link>

          )}

        </div>
      </nav>
    </>
  );
};

export default Header;