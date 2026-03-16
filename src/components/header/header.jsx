import logo from "../images/icons/logo.png";
import searchIcon from "../images/icons/search-icon.png";
import cartIcon from "../images/icons/cart.png";

// import "./App.css";
import "../style.css";
function Header() {
  return (
    <header className="header-wrapper">
      <div className="internal-wrapper">
        <div className="header-links-wrapper">
          <ul>
            <li>
              <a href="#">
                <img className="logo-link" src={logo} alt="" />
              </a>
            </li>
            <li>
              <a href="#">Mac</a>
            </li>
            <li>
              <a href="#">iphone</a>
            </li>
            <li>
              <a href="#">ipad</a>
            </li>
            <li>
              <a href="#">watch</a>
            </li>
            <li>
              <a href="#">tv</a>
            </li>
            <li>
              <a href="#">Music</a>
            </li>
            <li>
              <a href="#">support</a>
            </li>
            <li>
              <a href="#">
                <img className="search-link" src={searchIcon} alt="" />
              </a>
            </li>
            <li>
              <a href="#">
                <img className="cart-link" src={cartIcon} alt="" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;
