import { useState } from "react";
import { Link } from "react-router-dom";

const dashboardUrl = import.meta.env.VITE_DASHBOARD_URL;

const navLinks = [
  { to: "/about", label: "About" },
  { to: "/product", label: "Products" },
  { to: "/pricing", label: "Pricing" },
  { to: "/support", label: "Support" },
];

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar md:navbar-expand bg-white border-bottom p-5">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          <img src="/media/images/logo.svg" alt="StockForge" className="w-10" />
        </Link>

        {/* Desktop Nav Links (optional: hide on small screens if mobile uses the drawer) */}
        <ul className="nav navbar-nav d-none md:d-flex flex-row gap-3 ms-auto">
          <li className="nav-item">
            <a className="nav-link" href={`${dashboardUrl}/login`}>
              Login
            </a>
          </li>
          {navLinks.map((link) => (
            <li className="nav-item" key={link.to}>
              <Link className="nav-link" to={link.to}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Small Screen Menu Toggle Button */}
        <button
          type="button"
          className="md:d-none btn bg-transparent border-0 cursor-pointer"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <i className="fa-solid fa-bars fs-lg"></i>
        </button>
      </div>

      {/* Small Screen Menu (from first NavBar) */}
      <div
        className={`right-sidebar d-flex md:d-none flex-column gap-3 p-8 ${isOpen ? "open" : ""}`}
      >
        <div className="btn-two p-4 d-flex justify-content-between align-items-center fs-xl">
          <span className="font-weight-bold">Menu</span>
          <button
            type="button"
            className="btn bg-transparent p-0 cursor-pointer"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <i className="fa-solid fa-xmark cursor-pointer fs-xl"></i>
          </button>
        </div>

        <ul className="d-flex flex-column gap-5 p-4 cursor-pointer">
          <li className="nav-item">
            <a className="nav-link" href={`${dashboardUrl}/login`}>
              Login
            </a>
          </li>
          {navLinks.map((link) => (
            <li className="nav-item" key={link.to} onClick={closeMenu}>
              <Link className="nav-link" to={link.to}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default NavBar;
