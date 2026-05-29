import "./third.css";
import img6 from './assets/6.webp'

function Fifth() {
    return (
        <>
        <br /><br />
            <div className="third-background">
                <div className="third-left">
                    <h1>Action-oriented overview</h1>
                    <p>Podio surfaces the information your teams need to move projects forward while advanced reporting capabilities empower management decision-making.</p>
                    <span>Learn more</span>
                </div>
                <div className="third-right">
                    <img src={img6} alt="" />
                </div>
            </div>
        </>
    );
}

export default Fifth;

