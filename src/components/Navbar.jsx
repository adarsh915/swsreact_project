import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPhone, FaEnvelope, FaFacebookF, FaLinkedinIn,
  FaTwitter, FaInstagram, FaHeart, FaShoppingCart,
  FaChevronDown, FaBars, FaTimes
} from "react-icons/fa";

const Navbar = () => {
  const [shopOpen, setShopOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ── Top Bar ── */}
      <div style={styles.topBar}>
        <div style={styles.topLeft}>
          <span style={styles.topItem}><FaPhone /> +919910198952</span>
          <span style={styles.topItem}><FaEnvelope /> info@gen1eco.com</span>
        </div>
        <div style={styles.topRight}>
          <a href="#" style={styles.socialIcon}><FaFacebookF /></a>
          <a href="#" style={styles.socialIcon}><FaLinkedinIn /></a>
          <a href="#" style={styles.socialIcon}><FaTwitter /></a>
          <a href="#" style={styles.socialIcon}><FaInstagram /></a>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <nav style={styles.navbar}>
        {/* Logo */}
        <div style={styles.logo}>
          <span style={styles.logoText}>GEN-1<br />ECO</span>
        </div>

        {/* Hamburger Button (mobile) */}
        <div style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>

        {/* Nav Links */}
        <ul style={{ ...styles.navLinks, ...(menuOpen ? styles.navLinksOpen : {}) }}>
          <li style={styles.navItem}>
            <Link to="/" style={styles.navLink} onClick={() => setMenuOpen(false)}>Home</Link>
          </li>
          <li style={styles.navItem}>
            <Link to="/about" style={styles.navLink} onClick={() => setMenuOpen(false)}>About Us</Link>
          </li>

          {/* Shop Now Dropdown */}
          <li style={{ ...styles.navItem, position: "relative" }}>
            <span
              style={{ ...styles.navLink, cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
              onClick={() => setShopOpen(!shopOpen)}
            >
              Shop Now <FaChevronDown size={11} />
            </span>
            {shopOpen && (
              <ul style={styles.dropdown}>
                <li>
                  <Link to="/products" style={styles.dropLink} onClick={() => { setShopOpen(false); setMenuOpen(false); }}>
                    All Products
                  </Link>
                </li>
                <li>
                  <Link to="/products/eco" style={styles.dropLink} onClick={() => { setShopOpen(false); setMenuOpen(false); }}>
                    Eco Products
                  </Link>
                </li>
                <li>
                  <Link to="/products/organic" style={styles.dropLink} onClick={() => { setShopOpen(false); setMenuOpen(false); }}>
                    Organic
                  </Link>
                </li>
              </ul>
            )}
          </li>

          <li style={styles.navItem}>
            <Link to="/privacy" style={styles.navLink} onClick={() => setMenuOpen(false)}>Privacy Policy</Link>
          </li>
          <li style={styles.navItem}>
            <Link to="/shipping" style={styles.navLink} onClick={() => setMenuOpen(false)}>Shipping Policy</Link>
          </li>
          <li style={styles.navItem}>
            <Link to="/contact" style={styles.navLink} onClick={() => setMenuOpen(false)}>Contact Us</Link>
          </li>

          {/* Mobile: show icons inside menu */}
          <li style={styles.mobileIcons}>
            <div style={styles.iconWrap}>
              <FaHeart size={20} />
              <span style={styles.badge}>0</span>
            </div>
            <div style={styles.iconWrap}>
              <FaShoppingCart size={20} />
              <span style={styles.badge}>0</span>
            </div>
            <Link to="/login" style={styles.navLink} onClick={() => setMenuOpen(false)}>Login / Register</Link>
          </li>
        </ul>

        {/* Desktop: Right Icons */}
        <div style={styles.rightIcons}>
          <div style={styles.iconWrap}>
            <FaHeart size={20} />
            <span style={styles.badge}>0</span>
          </div>
          <div style={styles.iconWrap}>
            <FaShoppingCart size={20} />
            <span style={styles.badge}>0</span>
          </div>
          <Link to="/login" style={styles.navLink}>Login / Register</Link>
        </div>
      </nav>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 768px) {
          .topBar { flex-direction: column; gap: 6px; text-align: center; }
          .hamburger { display: flex !important; }
          .navLinks { display: none; }
          .navLinksOpen { display: flex !important; }
          .rightIcons { display: none !important; }
          .mobileIcons { display: flex !important; }
        }
        @media (min-width: 769px) {
          .hamburger { display: none !important; }
          .mobileIcons { display: none !important; }
        }
      `}</style>
    </>
  );
};

const styles = {
  // Top Bar
  topBar: {
    background: "#2d2d2d",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 40px",
    fontSize: "14px",
    flexWrap: "wrap",
    gap: "6px",
  },
  topLeft: { display: "flex", gap: "20px", flexWrap: "wrap" },
  topItem: { display: "flex", alignItems: "center", gap: "6px" },
  topRight: { display: "flex", gap: "15px" },
  socialIcon: { color: "#fff", textDecoration: "none", fontSize: "15px" },

  // Navbar
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    position: "relative",
    flexWrap: "wrap",
  },

  // Logo
  logo: {
    background: "linear-gradient(135deg, #2a7a2a, #4caf50)",
    borderRadius: "50%",
    width: "65px",
    height: "65px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  logoText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: "13px",
    textAlign: "center",
    lineHeight: "1.3",
  },

  // Hamburger
  hamburger: {
    display: "none",
    cursor: "pointer",
    color: "#222",
    zIndex: 200,
  },

  // Nav Links
  navLinks: {
    display: "flex",
    listStyle: "none",
    gap: "50px",
    margin: 0,
    padding: 0,
    alignItems: "center",
    flexWrap: "wrap",
  },
  navLinksOpen: {
    display: "flex",
    flexDirection: "column",
    position: "absolute",
    top: "95px",
    left: 0,
    right: 0,
    background: "#fff",
    padding: "20px 30px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    zIndex: 100,
    gap: "15px",
  },
  navItem: { listStyle: "none" },
  navLink: {
    textDecoration: "none",
    color: "#222",
    fontWeight: "500",
    fontSize: "15px",
  },

  // Dropdown
  dropdown: {
    position: "absolute",
    top: "100%",
    left: 0,
    background: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    listStyle: "none",
    padding: "10px 0",
    margin: 0,
    minWidth: "160px",
    borderRadius: "6px",
    zIndex: 100,
  },
  dropLink: {
    display: "block",
    padding: "8px 20px",
    textDecoration: "none",
    color: "#222",
    fontSize: "14px",
  },

  // Right Icons (desktop)
  rightIcons: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  // Mobile Icons (inside menu)
  mobileIcons: {
    display: "none",
    alignItems: "center",
    gap: "20px",
    paddingTop: "10px",
    borderTop: "1px solid #eee",
  },

  iconWrap: {
    position: "relative",
    cursor: "pointer",
  },
  badge: {
    position: "absolute",
    top: "-8px",
    right: "-8px",
    background: "#2a7a2a",
    color: "#fff",
    borderRadius: "50%",
    width: "18px",
    height: "18px",
    fontSize: "11px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};

export default Navbar;