import Header from "./Header";

function Account() {
	const u = async () => {
		const res = await fetch("http://localhost:3000");
		const data = await res.text();
		console.log(data);
	};
	u();
	return (
		<>
			<Header></Header>
		</>
	);
}
export default Account;
