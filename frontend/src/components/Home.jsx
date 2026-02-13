import { useNavigate } from "react-router-dom";
import AppNavbar from "../components/Navbar";

import gif1 from "../assets/homepagedisplaygif1.gif";
import gif2 from "../assets/homepagedisplaygif2.gif";
import shurimaImg from "../assets/shurima.jpg";
import voidImg from "../assets/the_void.jpeg";

const Home = () => {
  const navigate = useNavigate();

  const goRegion = (region) => {
    if (region === "shurima") navigate("/champions3");
    else if (region === "void") navigate("/champions1");
  };

  return (
    <div className="body-home">
      <div className="divbreak"></div>
      <AppNavbar />
      <div className="divbreak2"></div>

      <main className="container">
        <section className="morgSectionC">
          <div className="carousel-frame">
            <div
              id="myCarousel"
              className="carousel slide mb-6"
              data-bs-ride="carousel"
            >
              <div className="carousel-indicators">
                <button
                  type="button"
                  data-bs-target="#myCarousel"
                  data-bs-slide-to="0"
                  className="active"
                  aria-current="true"
                  aria-label="Slide 1"
                ></button>
                <button
                  type="button"
                  data-bs-target="#myCarousel"
                  data-bs-slide-to="1"
                  aria-label="Slide 2"
                ></button>
              </div>

              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src={gif1}
                    className="d-block w-100 morgCarouselImage"
                    alt="Sivir gameplay highlight"
                  />
                  <div className="container">
                    <div className="carousel-caption text-start">
                      <h1 className="cH1">Champion Archive</h1>
                      <p className="cPara">
                        Explore how champions evolved across art, kits, and
                        lore.
                      </p>
                      <p>
                        <button
                          className="btn btn-lg btn-primary"
                          onClick={() => goRegion("shurima")}
                        >
                          Enter Shurima
                        </button>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="carousel-item">
                  <img
                    src={gif2}
                    className="d-block w-100 morgCarouselImage"
                    alt="The Void gameplay highlight"
                  />
                  <div className="container">
                    <div className="carousel-caption text-end">
                      <h1 className="cH1">Meet the Champions</h1>
                      <p className="cPara">
                        See how champion design has changed over the years.
                      </p>
                      <p>
                        <button
                          className="btn btn-lg btn-primary"
                          onClick={() => goRegion("void")}
                        >
                          Enter The Void
                        </button>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#myCarousel"
                data-bs-slide="prev"
              >
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#myCarousel"
                data-bs-slide="next"
              >
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>
        </section>

        <div id="selection-screen">
          <h1 className="page-title">Travel to a Region</h1>
          <div className="row">
            <div className="col-md-6">
              <div
                className="region-chooser"
                tabIndex={0}
                role="button"
                onClick={() => goRegion("shurima")}
                onKeyDown={(e) => e.key === "Enter" && goRegion("shurima")}
              >
                <img src={shurimaImg} alt="Select Shurima" />
                <h2>Shurima</h2>
              </div>
            </div>
            <div className="col-md-6">
              <div
                className="region-chooser"
                tabIndex={0}
                role="button"
                onClick={() => goRegion("void")}
                onKeyDown={(e) => e.key === "Enter" && goRegion("void")}
              >
                <img src={voidImg} alt="Select The Void" />
                <h2>The Void</h2>
              </div>
            </div>
          </div>
        </div>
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
};

export default Home;
