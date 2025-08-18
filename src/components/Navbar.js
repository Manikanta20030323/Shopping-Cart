import logo from '../Images/logo.png';
import { FaShoppingCart } from "react-icons/fa";
function Navbar(){
    return(<div>
        <div>
            <img src={logo} height={50} width={70} alt='logo'></img>
        </div>

        <div>
            <div>
                Home
            </div>
            <div>
                <FaShoppingCart/>
            </div>
        </div>

    </div>)
}
export default Navbar;