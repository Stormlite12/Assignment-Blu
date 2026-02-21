export default function Navbar(){
    return (
        <div className="navbar">
              <a href="/" className="titles">Movies</a>
            <div className="Nav2">
                <a href="/about" className="child">About</a>
                <a href="/contact" className="child">Contact Us</a>
                <a href="/menu" className="child">Menu</a>
            </div>
        </div>
    )
}