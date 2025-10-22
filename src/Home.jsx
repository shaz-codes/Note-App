import Header from "./Header";
import Foot from "./Footer";
import Editor from "./Editor";
function Home() {
	return (
		<>
			<Header />

			<div
				style={{ height: "100vh", display: "flex", flexDirection: "column" }}
			>
				<h3 style={{ padding: "10%" }}>
					Lorem Ipsum is simply dummy text of the printing and typesetting
					industry. Lorem Ipsum has been the industry's standard dummy text ever
					since the 1500s, when an unknown printer took a galley of type and
					scrambled it to make a type specimen book. It has survived not only
					five centuries, but also the leap into electronic typesetting,
					remaining essentially unchanged. It was popularised in the 1960s with
					the release of Letraset sheets containing Lorem Ipsum passages, and
					more recently with desktop publishing software like Aldus PageMaker
					including versions of Lorem Ipsum.
				</h3>
				<div className="wrapper" style={{ flex: "1" }}>
					<Editor
						initialText={localStorage.getItem("text")}
						initialTitle={localStorage.getItem("title")}
					></Editor>
				</div>
			</div>
			<Foot></Foot>
		</>
	);
}
export default Home;
