// import { useState } from 'react'
import "./Nav.css";
import img1 from "./assets/1.svg";

function Nav() {
  return (
    <>
      <div className="everything">
        <div className="above-nav">
          <p>
            Podio is Now Part of Progress! <mark>Learn more.</mark>
          </p>
        </div>
        <nav>
          <img src={img1} alt="" />
          <div className="theFeatures">
            <div className="a-tag-and-down">
              <div className="the-flex">
                <a className="features">Features</a>
                <svg
                  className="mysvg"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 -960 960 960"
                  width="20px"
                  fill="#434343"
                >
                  <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z" />
                </svg>
              </div>
              <div className="dudu">
                <div className="on-first-one">
                  <div className="first-one">
                    <div className="two">
                      <div className="first-border"></div>
                      <h1 className="company">Collaboration</h1>
                    </div>
                    <div className="two-two">
                      <a>Workerspaces</a>
                      <a>Task Management</a>
                      <a>File Sharing</a>
                    </div>
                  </div>
                  <div className="first-one">
                    <div className="two">
                      <div className="first-border"></div>
                      <h1 className="company">Customization</h1>
                    </div>
                    <div className="two-two">
                      <a>Podio Apps</a>
                      <a>Workflow Automations</a>
                      <a>Integration & Extensions</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="a-tag-and-down">
              <div className="the-flex">
                <a className="features">Solutions</a>
                <svg
                  className="mysvg"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 -960 960 960"
                  width="20px"
                  fill="#434343"
                >
                  <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z" />
                </svg>
              </div>
              <div className="dudu">
                <div className="on-first-ones">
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
                </div>
              </div>
            </div>
            <div className="a-tag-and-down">
              <div className="the-flex">
                <a className="features">Pricing</a>
                <svg
                  className="dudus"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 -960 960 960"
                  width="20px"
                  fill="#434343"
                >
                  <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z" />
                </svg>
              </div>
              <div className="dudus"></div>
            </div>
            <div className="a-tag-and-down">
              <div className="the-flex">
                <a className="features">Resources</a>
                <svg
                  className="mysvg"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 -960 960 960"
                  width="20px"
                  fill="#434343"
                >
                  <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z" />
                </svg>
              </div>
              <div className="dudu">
                <div className="on-first-oness">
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
                  <div className="first-one">
                    <div className="two">
                      <div className="first-border"></div>
                      <h1 className="companys">Developers & Partners</h1>
                    </div>
                    <div className="two-two">
                      <a>Partners</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="forms">
            <button className="login">Login</button>
            <button className="signup">Sign up</button>
          </div>
        </nav>
      </div>
    </>
  );
}

export default Nav;
