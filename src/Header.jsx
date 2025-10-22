import { Link } from "react-router-dom";

function Header() {
	return (
		<header>
			<h1>My Note Taking App</h1>
			<ul>
				<li>
					<Link to={"/"}>Home</Link>
				</li>
				<li>
					<Link to={"/notes"}>Notes</Link>
				</li>
				<li>
					<Link to={"/about"}>About</Link>
				</li>
				<li>
					<Link to={"/account"}>Account</Link>
				</li>
			</ul>
		</header>
	);
}
export default Header;
