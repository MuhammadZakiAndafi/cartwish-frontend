import { use, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import "./Navbar.css";
import rocket from "../../assets/rocket.png";
import star from "../../assets/glowing-star.png";
import idButton from "../../assets/id-button.png";
import memo from "../../assets/memo.png";
import order from "../../assets/package.png";
import lock from "../../assets/locked.png";
import LinkWithIcon from "./LinkWithIcon";
import UserContext from "../../contexts/UserContext";
import CartContext from "../../contexts/CartContext";
import { getSuggestionsAPI } from "../../Services/productServices";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedItem, setSelectedItem] = useState(-1);
  const user = use(UserContext);
  const navigate = useNavigate();

  let cartArray = [];
  if (user) {
    const { cart } = use(CartContext);
    cartArray = cart;
  }

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    if (value.trim() === "") {
      setSuggestions([]);
      setSelectedItem(-1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
    }
    setSuggestions([]);
    setSelectedItem(-1);
  };

  const handleKeyDown = (e) => {
    if (suggestions.length === 0) return;

    if (selectedItem < suggestions.length) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedItem((current) =>
          current >= suggestions.length - 1 ? 0 : current + 1,
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedItem((current) =>
          current <= 0 ? suggestions.length - 1 : current - 1,
        );
      } else if (e.key === "Enter" && selectedItem >= 0) {
        e.preventDefault();
        const suggestion = suggestions[selectedItem];
        navigate(`/products?search=${encodeURIComponent(suggestion.title)}`);
        setSearch("");
        setSuggestions([]);
        setSelectedItem(-1);
      }
    } else {
      setSelectedItem(-1);
    }
  };

  useEffect(() => {
    if (search.trim() === "") return;

    let ignore = false;
    const delaySuggestions = setTimeout(() => {
      getSuggestionsAPI(search.trim())
        .then((res) => {
          if (!ignore) {
            setSuggestions(res.data);
            setSelectedItem(-1);
          }
        })
        .catch((err) => console.log(err));
    }, 300);

    return () => {
      ignore = true;
      clearTimeout(delaySuggestions);
    };
  }, [search]);

  return (
    <motion.nav
      className="align_center navbar"
      initial={{ opacity: 0, y: -38 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <div className="align_center">
        <h1 className="navbar_heading">Cartwish</h1>
        <form className="align_center navbar_form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="navbar_search"
            placeholder="Search Products"
            value={search}
            onChange={handleSearchChange}
            onKeyDown={handleKeyDown}
          />
          <button type="submit" className="search_button">
            Search
          </button>

          {suggestions.length > 0 && (
            <ul className="search_result">
              {suggestions.map((suggestion, index) => (
                <li
                  className={
                    selectedItem === index
                      ? "search_suggestion_link active"
                      : "search_suggestion_link"
                  }
                  key={suggestion._id}
                >
                  <Link
                    to={`/products?search=${encodeURIComponent(suggestion.title)}`}
                    onClick={() => {
                      setSearch("");
                      setSuggestions([]);
                      setSelectedItem(-1);
                    }}
                  >
                    {suggestion.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </form>
      </div>
      <div className="align_center navbar_links">
        <LinkWithIcon title="Home" link="/" emoji={rocket} />
        <LinkWithIcon title="Product" link="/products" emoji={star} />
        {!user && (
          <>
            <LinkWithIcon title="LogIn" link="/login" emoji={idButton} />
            <LinkWithIcon title="SignUp" link="/signup" emoji={memo} />
          </>
        )}
        {user && (
          <>
            <LinkWithIcon title="My Orders" link="/myorders" emoji={order} />
            <LinkWithIcon title="Logout" link="/logout" emoji={lock} />
            <NavLink to="/cart" className="align_center">
              Cart <p className="align_center cart_counts">{cartArray.length}</p>
            </NavLink>
          </>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
