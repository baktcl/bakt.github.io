import abajo from "../images/abajo.svg";
function Divisor() {
    return (
        <section>
            <a href="#Proyectos">
                <img src={abajo} class="flecha" alt="flecha" width="60"/>
            </a>
        
            <svg id="bigTriangleColor"
                xmlns="http://www.w3.org/2000/svg"
                version="1.1"
                width="100%"
                height="100"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true">
                <polygon points="0,0 50,100 0,100" />
                <polygon points="100,0 100,100 50,100" />
            </svg>

        </section>
    );
}

export default Divisor;