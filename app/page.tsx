import { existsSync } from "node:fs";
import { username } from "./data";
import Portfolio from "./portfolio";
export const revalidate = 3600;
export default async function Page() {
	let count: number | null = null;
	try {
		const res = await fetch(`https://api.github.com/users/${username}`, {
			next: { revalidate: 3600 },
			signal: AbortSignal.timeout(3000),
		});
		if (res.ok) {
			const data = await res.json();
			if (typeof data.public_repos === "number") count = data.public_repos;
		}
	} catch {
		/* The profile link remains available offline. */
	}
	return <Portfolio count={count} resume={existsSync("public/resume.pdf")} />;
}
