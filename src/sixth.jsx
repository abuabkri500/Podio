import "./sixth.css";
import img7 from "./assets/7.webp";
import img8 from "./assets/8.webp";
import img9 from "./assets/9.webp";
function Sixth() {
  return (
    <>
      <br />
      <br />
      <div className="above-the-divs">
        <div className="sixth-background">
          <h1 className="theh1">
            Tighter collaboration for greater durability
          </h1>
          <p className="thep">
            Clearly defined roles and a custom tool fitted to how your team
            works best will help improve delivery time, effectiveness and
            relationships.
          </p>
        </div>
        <div className="thethree-divs">
          <div className="one">
            <img src={img7} alt="" />
            <div className="padding">
            <p className="third-left-h1">Easy admin</p>
            <span className="third-left-p">Granular admin capabilities let you control who has access to your Podio workspaces and the ability to quickly make adjustments.</span>
            </div>
          </div>
          <div className="one">
            <img src={img8} alt="" />
           <div className="padding">
           <p className="third-left-h1">Fast communication</p>
           <span className="third-left-p">Bring your clients, freelancers and other external parties into Podio for free and eliminate lengthy email threads and time-consuming file sharing.</span>
           </div>
          </div>
          <div className="one">
            <img src={img9} alt="" />
            <div className="padding">
            <p className="third-left-h1">Custom-structure</p>
            <span className="third-left-p">Tailoring your processes to accommodate every step and stage that’s unique to your team ensures efficiency and effectiveness, in one place.</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Sixth;
