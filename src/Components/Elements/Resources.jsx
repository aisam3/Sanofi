import React, { useState } from "react";

function Resources() {
  const [toggle, setToggle] = useState(1);

  function updateToggle(id) {
    setToggle(id);
  }
  return (
    <div>
      <div className="resources" id="resource">
        <div className="resource-heading">Additional Resources</div>
        <div className="tab">
          <ul className="resources-item">
            <li onClick={() => updateToggle(1)}>All</li>
            <li onClick={() => updateToggle(2)}>NewsLetters</li>
            <li onClick={() => updateToggle(3)}>Podcasts</li>
            <li onClick={() => updateToggle(4)}>Brouchres</li>
            <li onClick={() => updateToggle(5)}>RoundTables</li>
          </ul>

          <div className={toggle === 1 ? "show-content" : "content"}>
            <div>
              <div className="cards row1 container">
                <div className="row All">
                  <div className="col-4 card1">
                    {" "}
                    <div className="card" style={{ width: "18rem" }}>
                      <img
                        src="Assets/cards/image.png"
                        className="card-img-top"
                        alt="..."
                      />
                      <div className="card-body">
                        <h5 className="card-title">Card title</h5>
                        <p className="card-text">
                          Some quick example text to build on the card title and
                          make up the bulk of the card's content.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-4 card2">
                    {" "}
                    <div className="card" style={{ width: "18rem" }}>
                      <img
                        src="Assets/cards/Image2.png"
                        className="card-img-top"
                        alt="..."
                      />
                      <div className="card-body">
                        <h5 className="card-title">Card title</h5>
                        <p className="card-text">
                          Some quick example text to build on the card title and
                          make up the bulk of the card's content.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-4 card3">
                    <div className="card" style={{ width: "18rem" }}>
                      <img
                        src="Assets/Cards/podcast1.png"
                        className="card-img-top"
                        alt="..."
                      />
                      <div className="card-body">
                        <h5 className="card-title">Card title</h5>
                        <p className="card-text">
                          Some quick example text to build on the card title and
                          make up the bulk of the card's content.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cards row2 container">
                <div className="row All">
                  <div className="col-4 card1">
                    {" "}
                    <div className="card" style={{ width: "18rem" }}>
                      <img
                        src="Assets/cards/podcast2.png"
                        className="card-img-top"
                        alt="..."
                      />
                      <div className="card-body">
                        <h5 className="card-title">Card title</h5>
                        <p className="card-text">
                          Some quick example text to build on the card title and
                          make up the bulk of the card's content.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-4 card2">
                    {" "}
                    <div className="card" style={{ width: "18rem" }}>
                      <img
                        src="Assets/cards/roundtable1.png"
                        className="card-img-top"
                        alt="..."
                      />
                      <div className="card-body">
                        <h5 className="card-title">Card title</h5>
                        <p className="card-text">
                          Some quick example text to build on the card title and
                          make up the bulk of the card's content.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-4 card3">
                    <div className="card" style={{ width: "18rem" }}>
                      <img
                        src="Assets/Cards/brochure1.png"
                        className="card-img-top"
                        alt="..."
                      />
                      <div className="card-body">
                        <h5 className="card-title">Card title</h5>
                        <p className="card-text">
                          Some quick example text to build on the card title and
                          make up the bulk of the card's content.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={toggle === 2 ? "show-content" : "content"}>
            <div className="cards row1 container">
              <div className="row">
                <div className="col-4 card1">
                  {" "}
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/Image.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">NEWSLETTER</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-4 card2">
                  {" "}
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/Image1.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">NEWSLETTER</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-4 card3">
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/Image2.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">NEWSLETTER</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="cards row2 container">
              <div className="row">
                <div className="col-4 card1">
                  {" "}
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/Image3.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">NEWSLETTER</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-4 card1">
                  {" "}
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/Image4.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">NEWSLETTER</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={toggle === 3 ? "show-content" : "content"}>
            <div className="cards row1 container">
              <div className="row">
                <div className="col-4 card1">
                  {" "}
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/podcast1.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">PODCAST</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-4 card2">
                  {" "}
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/podcast2.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">PODCAST</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-4 card3">
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/podcast3.jpg"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">PODCAST</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={toggle === 4 ? "show-content" : "content"}>
            <div className="cards row1 container">
              <div className="row All">
                <div className="col-4 card1">
                  {" "}
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/brochure1.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">BROCHURE</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-4 card2">
                  {" "}
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/brochure2.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">BROCHURE</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-4 card3">
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/brochure3.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">BROCHURE</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={toggle === 5 ? "show-content" : "content"}>
            <div className="cards row1 container">
              <div className="row All">
                <div className="col-4 card1">
                  {" "}
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/roundtable1.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">ROUNDTABLE</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-4 card2">
                  {" "}
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/roundtable2.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">ROUNDTABLE</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-4 card3">
                  <div className="card" style={{ width: "18rem" }}>
                    <img
                      src="Assets/cards/roundtable1.png"
                      className="card-img-top"
                      alt="..."
                    />
                    <div className="card-body">
                      <p className="news">ROUNDTABLE</p>
                      <h5 className="card-title">Card title</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resources;
