import {Link} from "react-router-dom"

export const HeLinkder = () => {
    return (
        <header>
        
            <ul>
                <li>
                    <Link to= "/">Home</Link>
                </li>
                 <li>
                    <Link to = "/Linkbout">About</Link>
                </li>
                 <li>
                    <Link to = "/contLinkct">ContLinkct</Link>
                </li>
                 <li>
                    <Link to = "/blog">Blog</Link>
                </li>
            </ul>
            
        </header>
    );
};