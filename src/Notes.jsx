import { useState } from "react";
import Header from "./Header";
import Editor from "./Editor";

function Notes() {
	const [notes, setNotes] = useState(JSON.parse(localStorage.getItem("notes")));
	console.log(notes);
	const handleDelete = (note) => {
		const newNotes = notes.filter((e, i) => {
			return note != i;
		});
		localStorage.setItem("notes", JSON.stringify(newNotes));
		setNotes(JSON.parse(localStorage.getItem("notes")));
	};
	return (
		<>
			<Header></Header>
			<div
				style={{
					minHeight: "100vh",
					paddingTop: "100px",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
				}}
			>
				{notes.map((e, i) => {
					return (
						<Editor
							key={i}
							initialText={e.text}
							initialTitle={e.title}
							editIndex={i}
							handle_delete={() => {
								handleDelete(i);
							}}
						>
							{/* <h1>{e.title}</h1>
						<p>{e.text}</p>
						<button
							onClick={() => {
								handleDelete(i);
							}}
						>
							Delete
						</button> */}
						</Editor>
					);
				})}
			</div>
		</>
	);
}
export default Notes;
