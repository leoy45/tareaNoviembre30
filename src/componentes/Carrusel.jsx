export default function Carrusel(){
    return(
        <div style={{width:"600px"}} id="carouselExample" className="carousel carousel-overlay slide">
        <div className="carousel-inner rounded-5">
            <div className="carousel-item active">
            <img src="2.jpeg" className="d-block w-100" alt="..."></img>
            </div>
            <div className="carousel-item">
            <img src="3.jpeg" className="d-block w-100" alt="..."></img>
            </div>
            <div className="carousel-item">
            <img  src="images.jpeg" className="d-block w-100" alt="..."></img>
            </div>
        </div>
        <div className="carousel-overlay-controls">
            <div>
            <button className="btn-icon btn-sm btn-subtle theme-secondary" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                <span className="carousel-icon-prev" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="btn-icon btn-sm btn-subtle theme-secondary" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                <span className="carousel-icon-next" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
            </div>
            <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>
        </div>
        </div>
    )
}