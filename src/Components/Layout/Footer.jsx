import React from "react";

function Footer() {
  return (
    <div className="footer">
      <div className="foot">
        <div>
          <span className="reserved">@2023 Sanofi. All rights reserved.</span>
        </div>
        <div>
          <ul className="foot-items">
            <li>
              <a href="/">Privacy Policy</a>
            </li>
            <li>
              <a href="/">Sanofi Studios</a>
            </li>
            <li>
              <a href="/">AE Reporting</a>
            </li>
            <li>
              <a href="/">Clinical Trials Site Locator</a>
            </li>
            <li>
              <a href="/">Neurology CME</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Footer;
