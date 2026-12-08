
function Footer() {
  return (
    <footer className="bg-dark text-white p-4 mt-5">

      <div className="container">
        <div className="row">

          <div className="col-md-6">
            <h5>Quick Links</h5>
            <p>Dashboard</p>
            <p>Students</p>
            <p>Courses</p>
            <p>Reports</p>
          </div>

          <div className="col-md-6">
            <h5>Contact Information</h5>
            <p>Email: support@studentportal.edu</p>
            <p>Location: Karachi, Pakistan</p>
          </div>

        </div>

        <hr />

        <p className="text-center">
          © 2026 StudentPortal. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
