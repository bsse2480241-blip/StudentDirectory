
function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-semibold" href="#">
          StudentPortal
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav me-auto ms-lg-4">
            <li className="nav-item">
              <a className="nav-link" href="#">Dashboard</a>
            </li>

            <li className="nav-item">
              <a className="nav-link active" href="#">Students</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Courses</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Reports</a>
            </li>
          </ul>

          <form
            className="d-flex"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
            />

            <button className="btn btn-primary" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
