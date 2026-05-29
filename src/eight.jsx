import "./eight.css";
import img11 from "./assets/11.webp";

function Eight() {
    return (
        <>
            <div className="everything-one-eight">
                <img src={img11} alt="" />
                <div className="gray">
                    <h1>Get started on Podio</h1>
                    <p>For streamlined work that will drive your business forward.</p>
                </div>
                <div className="lemon">
                    <h1>Sign up today</h1>
                    <svg
                        className="display-block"
                        xmlns="http://www.w3.org/2000/svg"
                        height="40px"
                        viewBox="0 -960 960 960"
                        width="60px"
                        fill="#000000"
                    >
                        <path d="m560-240-56-58 142-142H160v-80h486L504-662l56-58 240 240-240 240Z" />
                    </svg>
                    <svg
                        className="display-none"
                        xmlns="http://www.w3.org/2000/svg"
                        height="40px"
                        viewBox="0 -960 960 960"
                        width="60px"
                        fill="#FFFFFF"
                    >
                        <path d="m560-240-56-58 142-142H160v-80h486L504-662l56-58 240 240-240 240Z" />
                    </svg>
                </div>
            </div>
        </>
    );
}
export default Eight;
