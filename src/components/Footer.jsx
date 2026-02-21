import { useLocation } from 'react-router-dom';

export default function Footer(){
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    return (
        <div className="footer"> 
            <p>© Copyright Movies. All Rights Reserved</p>
            {isHomePage && <a className="addButton" href="/addMovies">+</a>}
        </div>
        
    )
}