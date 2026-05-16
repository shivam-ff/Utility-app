import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router";

export default function Navbar(props) {
  const handlered = () => {
    document.body.style.backgroundColor = "red";
  };

  const handleyellow = () => {
    document.body.style.backgroundColor = "yellow";
  };

  const handlegreen = () => {
    document.body.style.backgroundColor = "green";
  };

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg navbar-${
          props.style === "primary" ? "light" : "dark"
        } bg-${props.style}`}
      >
        <div className="container-fluid">
          <Link className="navbar-brand" to="/Textarea">
            {props.title}
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" to="/Textarea">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/About">
                  {props.aboutText}
                </Link>
              </li>
            </ul>

            <p
              className={`mx-3 my-1 text-${
                props.style === "primary" ? "dark" : "light"
              }`}
            >
              Tap to change background
            </p>

            <div className="buttonContainer">
              <div
                className="btn-group"
                role="group"
                aria-label="Basic mixed styles example"
              >
                <button
                  type="button"
                  className="btn btn-danger rounded-circle mx-1"
                  onClick={handlered}
                  style={{ width: "30px", height: "30px" }}
                ></button>

                <button
                  type="button"
                  className="btn btn-warning rounded-circle mx-1"
                  onClick={handleyellow}
                  style={{ width: "30px", height: "30px" }}
                ></button>

                <button
                  type="button"
                  className="btn btn-success rounded-circle mx-1"
                  onClick={handlegreen}
                  style={{ width: "30px", height: "30px" }}
                ></button>
              </div>
            </div>

            <div className="form-check form-switch mx-4">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="switchCheckDefault"
                onClick={props.togglecolor}
              />

              <label
                className={`form-check-label text-${
                  props.style === "primary" ? "dark" : "light"
                }`}
                htmlFor="switchCheckDefault"
              >
                {props.btnTxt}
              </label>
            </div>

            <form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />

              <button
                type="submit"
                className={`btn btn-danger text-${
                  props.style === "primary" ? "dark" : "light"
                }`}
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  aboutText: PropTypes.string.isRequired,
};

Navbar.defaultProps = {
  title: "Enter title...",
  aboutText: "About",
};
