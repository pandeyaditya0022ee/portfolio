import { ImageResponse } from "next/og";
export default function Image() {
	return new ImageResponse(
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				background: "#0b0d10",
				color: "#7dd3c7",
				width: "100%",
				height: "100%",
				padding: 90,
				fontSize: 38,
				justifyContent: "space-between",
			}}
		>
			aditya.
			<div style={{ fontSize: 90, color: "#f1f1ed" }}>Aditya Kumar Pandey.</div>
			Full-Stack Developer & AI Enthusiast
		</div>,
		{ width: 1200, height: 630 },
	);
}
