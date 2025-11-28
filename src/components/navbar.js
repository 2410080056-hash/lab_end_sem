import { Link } from "react-router";
const Navbar = () => {
    return ( 

        <div className="Navbar">
            <h1>Internship Portal</h1>
            <Link to="/insertnew">Insert New</Link>
            <Link to="/editrecord">Edit Record</Link>
            <Link to="/">Home</Link>
        
        </div>



     );
}
 
export default Navbar;