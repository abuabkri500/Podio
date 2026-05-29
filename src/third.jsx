import "./third.css";
import img4 from './assets/4.webp'

function Third() {
    return (
        <>
            <div className="third-background">
                <div className="third-left">
                    <h1>Action-oriented overview</h1>
                    <p>Podio surfaces the information your teams need to move projects forward while advanced reporting capabilities empower management decision-making.</p>
                    <span>Learn more</span>
                </div>
                <div className="third-right">
                    <img src={img4} alt="" />
                </div>
            </div>
        </>
    );
}

export default Third;
