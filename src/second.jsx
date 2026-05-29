import './second.css'
import img3 from './assets/3.webp'


function Second() {
    return (
        <>
        <div className="second-background">
            <div className="second-left">
                <img src={img3}alt="" />
            </div>
            <div className="second-right">
                <p>Consolidated data</p>
                <h1>Drive your project forward, successfully</h1>
                <p>Podio transforms your project data into one tool to align all content, conversations, and process into one collaboration point.</p>
            </div>
        </div>
        </>
    )
}

export default Second