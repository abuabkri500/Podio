import './first.css'
import img2 from "./assets/2.webp";

function First() {
    return (
        <>
            {/* <br /><br /><br /><br /><br /> */}
            <div className="everythings">
                <div className="left">
                    <div className="inner-left">
                        <h1>Podio gets your team working in sync</h1>
                        <p>Build powerful low-code business solutions to customize work and communication</p>
                        <button>Sign up now</button>
                    </div>
                </div>
                <div className="right">
                    <img src={img2} alt="" />
                </div>
            </div>
        </>
    )

}

export default First