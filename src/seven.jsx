import './seven.css'
import img10 from './assets/10.webp'


function Seven() {
    return (
        <>
        <div className="grey"></div>
        <div className="second-backgrounds">
            <div className="second-left">
                <img src={img10}alt="" />
            </div>
            <div className="second-right">
                <p>Secure foundation</p>
                <h1>Dependability you can trust to run your business</h1>
                <p>Rely on Podio’s stability (99.99% uptime last year) and intuitive interface makes deployment straightforward. And as part of ShareFile, we adhere to the most rigorous security standards.</p>
                <button className='white-papper'>Download Whitepaper</button>
            </div>
        </div>
        <div className="all-the-three-divs">
        <div className="another-three-divs">
            <div className="black-border"></div>
            <p>SECURITY HOSTING</p>
            <h1>All data is stored with Amazon Web Services in Dublin and backed up in a seperate AWS datacenter, guaranteeing continuity for your business.</h1>
        </div>
        <div className="another-three-divs">
            <div className="black-border"></div>
            <p>FORTIFIED PROTETION</p>
            <h1>We use HTTPS- encryption from the serviceto client browser, Advanced Encryption Standards with a 256 bit- key on files, and access via Single Sockets Layer- secured connections.</h1>
        </div>
        <div className="another-three-divs">
            <div className="black-border"></div>
            <p>STRICT COMPLIANCE</p>
            <h1>Podio is compliant with the U.S - E.U. and U.S. - Privacy Shield compliance framework and conforms to ISO27001 security policies.</h1>
        </div>
        </div> 
        <div className="grey"></div>
        </>
    )
}

export default Seven