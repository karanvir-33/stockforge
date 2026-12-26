import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { logout, redirectToWeb } from "../api/auth";
import { MyContext } from "../MyContext";

const navLinks = [
  { name: "Dashboard", path: "/" },
  { name: "Orders", path: "/orders" },
  { name: "Holdings", path: "/holdings" },
  { name: "Funds", path: "/funds" },
  { name: "Apps", path: "/apps" },
];

function Menu() {
  const { username, setSelectedStock } = useContext(MyContext);
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
    setSelectedStock((prev) => ({
      ...prev,
      isSelected: false,
    }));
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen((prev) => !prev);
  };

  const displayName = username
    ? username.charAt(0).toUpperCase() + username.slice(1)
    : "there";

  return (
    <div className="menu-container">
      <img src="media/logo.png" alt="Logo" className="h-2 w-2" />
      <div className="menus">
        <ul className="my-auto">
          {navLinks.map((navLink, idx) => (
            <li key={idx}>
              <Link
                to={navLink.path}
                className={`text-decoration-none ${selectedMenu === idx ? "fg-danger" : "fg-secondary"}`}
                onClick={() => handleMenuClick(idx)}
              >
                {navLink.name}
              </Link>
            </li>
          ))}
        </ul>

        <div
          className="profile position-relative border-start ps-5 d-flex flex-column"
          onClick={handleProfileClick}
        >
          <div className="d-flex">
            <div className="avatar">
              {(username ?? "U").slice(0, 2).toUpperCase()}
            </div>
            <p className="username my-auto">{displayName}</p>
          </div>
          {isProfileDropdownOpen ? <ProfileDropDown /> : null}
        </div>
      </div>
    </div>
  );
}

function ProfileDropDown() {
  const handleClick = async (e) => {
    e.preventDefault();

    const isLoggedOut = await logout();
    if (isLoggedOut) {
      setTimeout(() => {
        redirectToWeb();
      }, 1000);
    }
  };

  return (
    <>
      <div
        className="position-absolute top-100 mt-3 bg-white w-100 ps-3 pb-3"
        style={{ zIndex: 1000 }}
      >
        <hr />
        <p>Profile</p>
        <p>Support</p>
        <button
          type="button"
          className="btn fs-xs fg-primary"
          onClick={handleClick}
        >
          Logout
        </button>
      </div>
    </>
  );
}

export default Menu;