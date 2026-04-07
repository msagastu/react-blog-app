// this uses link instead of <a> to prevent refresh

import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navigation-bar">  

            <h2>Blogger-Tag</h2>

            <div className="navigation-links">
                <Link to="/" className="navigation-item">Blog Post </Link>
                {/*<Link to="/post" className="navigation-item" >Individual Posts </Link>
                */}
                <Link to="/post/:postId" className="navigation-item">Individual Posts</Link>
                <Link to="/contact" className="navigation-item">Contact Page </Link>
            </div>

        </nav>
    );
}

export default Navbar;