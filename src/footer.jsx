import "./footer.css";
import img12 from "./assets/12.png";

function Footer() {
  return (
    <>
      <div className="before-footer">
        <div className="first-one">
          <div className="two">
            <div className="first-border"></div>
            <h1 className="company">Company</h1>
          </div>
          <div className="two-two">
            <a>Partners</a>
            <a>Careers</a>
          </div>
        </div>
        <div className="first-one">
          <div className="two">
            <div className="first-border"></div>
            <h1 className="company">Use Cases</h1>
          </div>
          <div className="two-two">
            <a>Project Management</a>
            <a>CRM</a>
          </div>
        </div>
        <div className="first-one">
          <div className="two">
            <div className="first-border"></div>
            <h1 className="company">Industries</h1>
          </div>
          <div className="two-two">
            <a>Accounting</a>
            <a>Agencies</a>
            <a>Real Estate</a>
          </div>
        </div>
        <div className="first-one">
          <div className="two">
            <div className="first-border"></div>
            <h1 className="company">Support</h1>
          </div>
          <div className="two-two">
            <a>Help Center</a>
            <a>Contact Us</a>
            <a>Podio Status</a>
          </div>
        </div>
      </div>
      <footer>
        <img src={img12} alt="" />
        <span>
          ShareFile is part of the Progress product portfolio. Progress is the
          leading provider of application development and digital experience
          technologies.
        </span>
        <div className="a-tags">
          <a>About Us</a>
          <a>Awards</a>
          <a>Press Releases</a>
          <a>Media Coverage</a>
          <a>Careers</a>
          <a>Offices</a>
        </div>
        <p>
          Copyright © 2025 Progress Software Corporation and/or its subsidiaries
          or affiliates. All Rights Reserved.
        </p>
        <span>
          Progress and certain product names used herein are{" "}
          <mark className="trade-mark">trademarks</mark> or registered
          trademarks of Progress Software Corporation and/or one of its
          subsidiaries or affiliates in the U.S. and/or other countries.
          Trademarks for appropriate markings. Any other trademarks contained
          herein are the property of their respective owners.
        </span>
        <br />
        <div className="last">
          <a className="licences">License Agreement</a>
          <a className="do-not">Do Not Sell or Share My Personal Information</a>
        </div>
      </footer>
    </>
  );
}

export default Footer;
