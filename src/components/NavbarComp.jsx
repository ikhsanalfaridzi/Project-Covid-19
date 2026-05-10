import { Navbar, NavbarBrand, NavbarCollapse, NavbarToggle } from "flowbite-react";
import  imageLogo from "../assets/covidLogo.svg"
import { Link } from "react-router-dom";

export default function NavbarComp() {
  return (
    <Navbar fluid rounded>
      <NavbarBrand>
        <Link to = "/">
        <img src={imageLogo} className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        </Link>
      </NavbarBrand>
      <NavbarToggle />
      <NavbarCollapse>
        <Link to="/" active className="text-white">
          The Data
        </Link>
        <Link to="/about" className="text-white">
          About The Data
        </Link>
        <Link to="/graphics" className="text-white">Graphics</Link>
        <Link to="/references" className="text-white">References</Link>
        <Link to="/account" className="text-white">Analystic</Link>
        <Link to="/anime" className="text-white">Anime js</Link>
      </NavbarCollapse>
    </Navbar>
  );
}
