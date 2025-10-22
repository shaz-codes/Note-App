import "./App.css";
import Home from "./Home";
import About from "./About";
import Notes from "./Notes";
import Account from "./Account";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function App() {
	return (
		<>
			<Router>
				<Routes>
					<Route path="/" Component={Home} />
					<Route path="/about" Component={About} />
					<Route path="/notes" Component={Notes} />
					<Route path="/account" Component={Account} />
				</Routes>
			</Router>
		</>
	);
}

export default App;
