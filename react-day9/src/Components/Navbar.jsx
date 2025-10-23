import {Link} from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-blue-300 p-4 text-white font-bold ">
        <ul className=" hower:underline flex gap-4 justify-center  ">
            <li>
                <Link to="/" className=" hover:underline">Home</Link>
            </li>
            <li>
                <Link to="/about" className=" hover:underline">About</Link>
            </li>
            <li>
                <Link to="/contact" className=" hover:underline">Contact</Link>
            </li>
        </ul>
    </nav>
  )
}

export default Navbar
