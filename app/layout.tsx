import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./style.css";
import { ThemeProvider } from "next-themes";
import { base } from "./site";
import { links } from "./data";
export const metadata = {
	metadataBase: base,
	title: "Aditya Kumar Pandey | Full-Stack Developer & AI Enthusiast",
	description:
		"Explore Aditya’s backend services, full-stack projects and generative AI experiments at SLIET Longowal.",
	openGraph: {
		type: "website",
		title: "Aditya Kumar Pandey",
		description: "Full-Stack Developer & AI Enthusiast",
	},
};
export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body>
				<script type="application/ld+json">
					{JSON.stringify({
						"@context": "https://schema.org",
						"@type": "Person",
						name: "Aditya Kumar Pandey",
						sameAs: Object.values(links),
					})}
				</script>
				<ThemeProvider
					attribute="class"
					defaultTheme="dark"
					enableSystem={false}
				>
					{children}
				</ThemeProvider>
			</body>
		</html>
	);
}
