import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { LoginContext } from '../context/LoginContext';

function Navbar() {

  const {isLoggedIn,user,logout}=useContext(LoginContext)

  return (
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">
          Navbar
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <Link class="nav-link active" aria-current="page" to={"/"}>
                Home
              </Link>
            </li>

            <li class="nav-item">
              <Link class="nav-link" to={"/products"}>
                Products
              </Link>
            </li>

            <li class="nav-item">
              <Link class="nav-link" to={"/recipes"}>
                Recipes
              </Link>
            </li>

            <li class="nav-item">
              <Link class="nav-link" to={"/useeffect-example"}>
                useEffect Example
              </Link>
            </li>

            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Dropdown
              </a>
              <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                <li>
                  <Link
                    class="dropdown-item"
                    href="#"
                    to={"/uncontrolled-form"}
                  >
                    uncontrolled-form
                  </Link>
                </li>

                <li>
                  <Link class="dropdown-item" href="#" to={"/controlled-form"}>
                    controlled-form
                  </Link>
                </li>

                <li>
                  <Link
                    class="dropdown-item"
                    href="#"
                    to={"/controlled-form-2"}
                  >
                    controlled-form 2
                  </Link>
                </li>

                <li>
                  <Link class="dropdown-item" href="#" to={"/login"}>
                    Login
                  </Link>
                </li>

                <li>
                  <Link class="dropdown-item" href="#" to={"/register"}>
                    register
                  </Link>
                </li>

                <li>
                  <Link
                    class="dropdown-item"
                    href="#"
                    to={"/context-example-1"}
                  >
                    context example 1
                  </Link>
                </li>

                <li>
                  <Link class="dropdown-item" href="#" to={"/memoization"}>
                    Memoization
                  </Link>
                </li>
                 <li>
                  <Link class="dropdown-item" href="#" to={"/reducer"}>
                    Reducer
                  </Link>
                </li>
                {/* <li>
                  <a class="dropdown-item" href="#">
                    Another action
                  </a>
                </li> */}
                <li>
                  <hr class="dropdown-divider" />
                </li>
              {/*   <li>
                  <a class="dropdown-item" href="#">
                    Something else here
                  </a>
                </li> */}
              </ul>
            </li>
            {isLoggedIn() ? (
              <>
                <li class="nav-item">
                  <button class="nav-link" href="#" tabindex="-1" onClick={()=>logout()}>
                    Logout
                  </button>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="#" tabindex="-1">
                     {user?.email}
                  </a>
                </li>
              </>
            ) : (
              <>
{/*                 <li class="nav-item">
                  <a class="nav-link " href="#" tabindex="-1">
                    Login
                  </a>
                </li> */}

                <li class="nav-item">
                  <a class="nav-link " href="#" tabindex="-1">
                    Register
                  </a>
                </li>
              </>
            )}
          </ul>
          <form class="d-flex">
            <input
              class="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button class="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar