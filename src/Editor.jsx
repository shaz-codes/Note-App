import pencil from "./Pencil.svg";
import { useEffect, useRef, useState } from "react";

function Editor({ initialTitle, initialText, editIndex, handle_delete }) {
	const [focus, setFocus] = useState(false);
	const focusText = useRef(false);
	const title = useRef(null);
	const text = useRef(null);
	const [disable, setDisable] = useState(editIndex != null);

	console.log("render", focusText.current);
	useEffect(() => {
		if (editIndex != null && !disable) {
			text.current.focus();
		}
	}, [disable]);
	useEffect(() => {
		if (text == null) {
			return;
		}
		title.current.addEventListener("focus", () => {
			if (focusText.current) {
				setFocus(true);

				focusText.current = false;
			}
			console.log("focusin");
		});
		title.current.addEventListener("focusout", () => {
			setFocus(false);
			if (editIndex != null) {
				setTimeout(() => {
					if (document.activeElement != text.current) {
						setDisable(true);
					}
				}, 500);
			}
		});

		text.current.addEventListener("focus", () => {
			focusText.current = true;
			setFocus(true);
		});
		text.current.addEventListener("focusout", () => {
			setFocus(false);
			if (editIndex != null) {
				setTimeout(() => {
					if (document.activeElement != title.current) {
						setDisable(true);
					}
				}, 500);
			}
			console.log("focusout");
		});

		if (editIndex == null) {
			text.current.addEventListener("keyup", () => {
				const k = text.current.value;
				localStorage.setItem("text", k);
			});
			title.current.addEventListener("keyup", () => {
				const k = title.current.value;
				localStorage.setItem("title", k);
			});
		}
		title.current.value = initialTitle;
		text.current.value = initialText;
	}, []);
	const handle_submit = (e) => {
		const tetel = e.target.title.value;
		const txt = e.target.text.value;
		e.preventDefault();
		const note = { title: tetel, text: txt };
		const a = JSON.stringify(note);
		const b = JSON.parse(localStorage.getItem("notes"));
		// console.log(b);
		if (editIndex != null) {
			const editedNote = b.map((e, i) => {
				if (editIndex == i) {
					return note;
				} else {
					return e;
				}
			});
			localStorage.setItem("notes", JSON.stringify(editedNote));
		} else {
			if (
				title.current.value.trim() === `` &&
				text.current.value.trim() === ``
			) {
				return;
			}
			if (b == null) {
				localStorage.setItem("notes", JSON.stringify([note]));
			} else {
				localStorage.setItem("notes", JSON.stringify([...b, note]));
			}
			console.log(localStorage.getItem("notes"));
			localStorage.setItem("title", ``);
			localStorage.setItem("text", ``);
			title.current.value = ``;
			text.current.value = ``;
		}
	};
	return (
		<>
			<form
				className="noter"
				style={{
					height: focus ? "100%" : null,
					width: focus ? "100%" : null,
					minHeight: focus ? "300px" : null,
					padding: focus ? "40px" : null,
				}}
				onSubmit={(e) => {
					handle_submit(e);
				}}
				// ref={g}
			>
				<input
					type="text"
					ref={title}
					name="title"
					disabled={disable}
					placeholder="Enter title"
				></input>
				<textarea
					ref={text}
					name="text"
					disabled={disable}
					placeholder="Enter text"
				></textarea>
				{editIndex != null && (
					<button
						onClick={() => {
							setFocus(true);
							text.current.focus();
							setDisable(false);
						}}
					>
						<img src={pencil}></img>
					</button>
				)}
				<button className="submit" type="submit">
					submit
				</button>
				{editIndex != null && (
					<button
						className="del"
						onClick={() => {
							handle_delete();
						}}
					>
						Delete
					</button>
				)}
			</form>
		</>
	);
}
export default Editor;
