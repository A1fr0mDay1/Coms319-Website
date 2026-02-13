import AppNavbar from "../components/Navbar";
import "./Champions2.css";
import blankpfp from "../assets/blankpfp.jpg";


export default function Authors() {
  const teamMember1 = {
    name: "Morgan Crane",
    email: "morg28@iastate.edu",
    bio:
      "Computer Science student at Iowa State University. Worked on UI/UX, React routing/pages, styling, and backend integration for the Champion Archive project.",
    img: blankpfp,
    imgAlt: "Morgan Picture",
  };

  const teamMember2 = {
    name: "John Hartnett",
    email: "jhart@iastate.edu",
    bio:
      "Computer Science student at Iowa State University. Contributed champion research/content, project features, and helped develop the Champion Archive experience.",
    img: blankpfp,
    imgAlt: "John Picture",
  };

  return (
    <div className="champions2-page body-home">
      <AppNavbar />

      <main className="container champions2-main" style={{ marginTop: "2.25rem" }}>
        <h1 className="cH1">Authors</h1>
        <div className="divbreak"></div>

        <div className="card" style={{ marginBottom: "2rem" }}>
          <p className="inlD">
            <strong>Name:&nbsp;</strong>
          </p>
          <p className="inlD">{teamMember1.name}</p>
          <p></p>

          <img src={teamMember1.img} alt={teamMember1.imgAlt} />

          <p className="inlD">
            <strong>ISU email:&nbsp;</strong>
          </p>
          <p className="inlD">{teamMember1.email}</p>

          <p></p>
          <p>
            <strong>Biography:&nbsp;</strong>
          </p>
          <p>{teamMember1.bio}</p>
        </div>

        <div className="card" style={{ marginBottom: "3rem" }}>
          <p className="inlD">
            <strong>Name:&nbsp;</strong>
          </p>
          <p className="inlD">{teamMember2.name}</p>
          <p></p>

          <img src={teamMember2.img} alt={teamMember2.imgAlt} />

          <p className="inlD">
            <strong>ISU email:&nbsp;</strong>
          </p>
          <p className="inlD">{teamMember2.email}</p>

          <p></p>
          <p>
            <strong>Biography:&nbsp;</strong>
          </p>
          <p>{teamMember2.bio}</p>
        </div>

        <section>
          <h1 className="cH1">Course Information</h1>
          <div className="divbreak"></div>

          <div className="card" style={{ marginBottom: "3rem" }}>
            <p>COM S 3190 at Iowa State University: Construction of User Interfaces</p>
            <p>This assignment was made with direction from COM S 3190</p>
            <p>Course Instructor: Sarfaraz Ahmed Mohammed</p>
            <p>Assignment Prepared by: Pranava Sai Maganti</p>
          </div>
        </section>
      </main>

      <footer className="container py-4">
        <div className="row">
          <div className="text-white col-12 col-md text-center">
            <hr />
            <p className="d-block mb-3">
              &copy; 2025 | NM_16 - Morgan Crane & John Hartnett
            </p>
            <p>SE/COM S 319, Fall 2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
