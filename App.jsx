
import Navbar from "./components/Navbar";
import Breadcrumb from "./components/Breadcrumb";
import PageHeader from "./components/PageHeader";
import StudentCard from "./components/StudentCard";
import Pagination from "./components/Pagination";
import Footer from "./components/Footer";

import elsa from "./assets/elsa.png";
import rapunzel from "./assets/rapunzel.png";
import moana from "./assets/moana.png";
import ariel from "./assets/ariel.png";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <div className="container mt-3">
        <Breadcrumb />
        <PageHeader />

        <div className="row g-3 mt-2">
          <div className="col-12 col-sm-6 col-lg-3">
            <StudentCard
              name="Elsa"
              id={101}
              major="Computer Science"
              year={2}
              gpa={3.8}
              image={elsa}
            />
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <StudentCard
              name="Rapunzel"
              id={102}
              major="Information Technology"
              year={2}
              gpa={3.7}
              image={rapunzel}
            />
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <StudentCard
              name="Moana"
              id={103}
              major="Business Administration"
              year={2}
              gpa={3.9}
              image={moana}
            />
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <StudentCard
              name="Ariel"
              id={104}
              major="Software Engineering"
              year={2}
              gpa={3.6}
              image={ariel}
            />
          </div>
        </div>

        <Pagination />
      </div>

      <Footer />
    </>
  );
}

export default App;
