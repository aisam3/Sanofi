import React from "react";
import { MdKeyboardArrowRight } from "react-icons/md";

function Hero() {
  return (
    <div className="Hero">
      <div className="hero-left">
        <div className="hero-heading">MS Nerve Center</div>
        <div className="sub-heading">Looking through the MS lens</div>
        <div className="hero-description">
          Explore comprehensive collections of MS resources and <br /> stay up
          to date on the latest advancements in MS care.
        </div>
        <button className="hero-btn">
          <a href="#resource">Additional Resources</a>
          <span>
            <img className="btn-img" src="Assets/vector.png" alt="" />
          </span>
        </button>
      </div>
      <div className="hero-right">
        <div className="nerve">
          <div className="neuron"><img src="Assets/Neuron1.png" alt="" />
          </div>
          <div className="tcell">
            <span className="tcell-heading">
              <a href="/">Primer to MS</a>
              <MdKeyboardArrowRight />
            </span>
            <img src="Assets/Tcell.png" alt="" className="updown-animation1"/>
          </div>
          <div className="microglia">
            <span className="microglia-heading">
              <a href="/">Pathobiology of MS</a>
              <MdKeyboardArrowRight />
            </span>
            <img src="Assets/Microglia.png" alt="" className="updown-animation2"/>
          </div>
          <div className="bcell">
            <span className="bcell-heading">
              <a href="/">Patient Experience of MS</a>
              <MdKeyboardArrowRight />
            </span>
            <img src="Assets/Bcell.png" alt="" className="updown-animation3"/>
          </div>
          <div className="astrocyte">
            <span className="astrocyte-heading">
              <a href="/">Clinical Markers of MS</a>
              <MdKeyboardArrowRight />
            </span>
            <img src="Assets/Astrocyte.png" alt="" className="updown-animation4"/>
          </div>
          <div className="marcophage">
            <span className="marcophage-heading">
              <a href="/">Primer to Immunology and Neuroimmunology</a>
              <MdKeyboardArrowRight />
            </span>
            <img src="Assets/Macrophage.png" alt="" className="updown-animation5"/>
          </div>
          <div className="myelin">
            <span className="myelin-heading">
              <a href="/">Neurology Product and Pipeline Information</a>
              <MdKeyboardArrowRight />
            </span>
            <img src="Assets/Myelin.png" alt=""/>
          </div>
          <div className="vessel"><img  src="Assets/Vessel1.png" alt="" /></div>
          {/* <img src="Assets/Microglia.png" alt="" /> */}
        </div>
      </div>
    </div>
  );
}

export default Hero;
