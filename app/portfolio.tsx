"use client";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import {
	ArrowUpRight,
	ArrowDown,
	ArrowUp,
	Sun,
	Moon,
	Menu,
	X,
	Copy,
	Download,
	Code2,
	Terminal,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import Wave from "./wave";
import { ProjectArt, FocusArt, EventArt } from "./art";
import {
	skills,
	projects,
	links,
	email,
	username,
	education,
	events,
	interests,
	focus,
} from "./data";
const nav = ["Home", "About", "Skills", "Projects", "Education", "Contact"];
const arrow = <ArrowUpRight size={17} />;
function Social() {
	return (
		<div className="social">
			{Object.entries(links).map(([key, url]) => (
				<a key={key} href={url}>
					{key}
					{arrow}
				</a>
			))}
		</div>
	);
}
function Block({
	label,
	title,
	accent,
	children,
}: {
	label: string;
	title: string;
	accent: string;
	children: React.ReactNode;
}) {
	return (
		<section
			id={label.startsWith("02") ? "skills" : label.split(" ")[1].toLowerCase()}
		>
			<div className="wrap">
				<small>
					{label.slice(0, 2)} — {label.slice(3)}
				</small>
				<h2>
					{title} <em>{accent}</em>
				</h2>
				{children}
			</div>
		</section>
	);
}
function Skills() {
	const [index, set] = useState(1);
	const [name, desc, tools] = skills[index];
	return (
		<div className="split">
			<div className="choices">
				{skills.map(([key], i) => (
					<button
						type="button"
						aria-pressed={index === i}
						key={key}
						onClick={() => set(i)}
					>
						<code>0{i + 1}</code>
						{key}
						<span>→</span>
					</button>
				))}
			</div>
			<div key={index} className="appear" aria-live="polite">
				<small>
					<Terminal /> 0{index + 1} / 06
				</small>
				<h3>{name}</h3>
				<p>{desc}</p>
				{tools.map(([k, v]) => (
					<div className="pair" key={k}>
						<b>{k}</b>
						<span>{v}</span>
					</div>
				))}
			</div>
		</div>
	);
}
function Explore() {
	const [index, set] = useState(1);
	return (
		<section id="exploring">
			<div className="wrap split">
				<div className="stickyintro">
					<small>05 — Currently exploring</small>
					<h2>
						What I’m learning <em>right now.</em>
					</h2>
					<p>
						I like to start with a question, try an idea in code, and see where
						it breaks.
					</p>
					<FocusArt index={index} />
				</div>
				<div>
					{focus.map(([name, body], i) => (
						<button
							type="button"
							className="topic"
							key={name}
							aria-pressed={index === i}
							onMouseEnter={() => set(i)}
							onFocus={() => set(i)}
							onClick={() => set(i)}
						>
							<code>0{i + 1}</code>
							<span>
								<strong>{name}</strong>
								{body}
							</span>
						</button>
					))}
				</div>
			</div>
		</section>
	);
}
function Contact() {
	const [state, set] = useState("Copy email");
	return (
		<section id="contact">
			<div className="wrap">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<small>08 — Contact</small>
					<span className="status">Open to internships</span>
				</div>
				<h2>
					Let’s build <em>something together.</em>
				</h2>
				<p>
					I’m looking for a software engineering internship where I can
					contribute to a team and grow as an engineer. If you’re hiring, have a
					project in mind or just want to talk tech, I’d love to hear from you.
				</p>
				<div className="actions">
					<a className="mail" href={`mailto:${email}`}>
						{email}
						{arrow}
					</a>
					<button
						type="button"
						className="btn"
						aria-live="polite"
						onClick={async () => {
							try {
								await navigator.clipboard.writeText(email);
								set("Copied ✓");
							} catch {
								set("Select the email to copy");
							}
							setTimeout(() => set("Copy email"), 2200);
						}}
					>
						<Copy size={16} />
						{state}
					</button>
				</div>
				<Social />
			</div>
		</section>
	);
}
function Score() {
	const ref = useRef<HTMLSpanElement>(null);
	return (
		<motion.span
			ref={ref}
			viewport={{ once: true }}
			onViewportEnter={() => {
				const el = ref.current;
				if (!el || matchMedia("(prefers-reduced-motion:reduce)").matches)
					return;
				const start = performance.now();
				function update(now: number) {
					const v = Math.min(1, (now - start) / 850);
					if (el) el.textContent = (9.5 * v).toFixed(1);
					if (v < 1) requestAnimationFrame(update);
				}
				requestAnimationFrame(update);
			}}
		>
			9.5
		</motion.span>
	);
}
export default function Portfolio({
	count,
	resume,
}: {
	count: number | null;
	resume: boolean;
}) {
	const { theme, setTheme } = useTheme();
	const [open, toggle] = useState(false),
		[active, setActive] = useState("Home"),
		[pdf, load] = useState(false);
	const dialog = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		const sections = document.querySelectorAll("main>section");
		const reveal = new IntersectionObserver((entries) => {
			for (const entry of entries)
				if (entry.isIntersecting) {
					entry.target.classList.add("seen");
					reveal.unobserve(entry.target);
				}
		});
		for (const item of document.querySelectorAll(
			"section:not(#home)>.wrap,.project,.milestone,.topic,.interest",
		)) {
			item.classList.add("reveal");
			reveal.observe(item);
		}
		function track() {
			let current = "Home";
			for (const item of sections) {
				if (item.getBoundingClientRect().top > 150) break;
				current = item.id;
			}
			if (
				window.scrollY + innerHeight >=
				document.documentElement.scrollHeight - 4
			)
				current = "contact";
			setActive(
				(
					{
						coding: "projects",
						exploring: "projects",
						hackathons: "education",
					} as Record<string, string>
				)[current] || current.toLowerCase(),
			);
		}
		track();
		window.addEventListener("scroll", track);
		return () => {
			reveal.disconnect();
			window.removeEventListener("scroll", track);
		};
	}, []);
	return (
		<MotionConfig reducedMotion="user">
			<header>
				<div className="wrap flex items-center justify-between">
					{/* biome-ignore lint/a11y/useValidAnchor: The home link also dismisses mobile navigation. */}
					<a href="#home" className="logo" onClick={() => toggle(false)}>
						aditya.
					</a>
					<nav className={open ? "open" : ""}>
						{nav.map((n) => (
							<a
								key={n}
								href={`#${n.toLowerCase()}`}
								aria-current={
									active === n.toLowerCase() ? "location" : undefined
								}
								onClick={() => toggle(false)}
							>
								{n}
							</a>
						))}
					</nav>
					<div className="controls">
						{resume && (
							<button
								type="button"
								className="btn"
								onClick={() => {
									toggle(false);
									load(true);
									dialog.current?.showModal();
								}}
							>
								Résumé {arrow}
							</button>
						)}
						<button
							type="button"
							aria-label="Switch theme"
							onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
						>
							<Sun className="sun" />
							<Moon className="moon" />
						</button>
						<button
							type="button"
							className="menu"
							aria-label="Navigation"
							aria-expanded={open}
							onClick={() => toggle(!open)}
						>
							{open ? <X /> : <Menu />}
						</button>
					</div>
				</div>
			</header>
			<dialog
				ref={dialog}
				aria-label="Résumé preview"
				onClose={() => load(false)}
			>
				<div className="controls">
					<a href="/resume.pdf" target="_blank" rel="noreferrer">
						Open PDF {arrow}
					</a>
					<a href="/resume.pdf" download="Aditya_Kumar_Pandey_Resume.pdf">
						<Download size={16} /> Download
					</a>
					<button
						type="button"
						className="ml-auto"
						aria-label="Close preview"
						onClick={() => dialog.current?.close()}
					>
						<X />
					</button>
				</div>
				{pdf && (
					<iframe
						title="Aditya Kumar Pandey résumé"
						src="/resume.pdf#view=FitH"
					/>
				)}
			</dialog>
			<main>
				<section id="home">
					<Wave />
					<div className="wrap appear">
						<div className="status">Open to internships</div>
						<h1>
							Aditya Kumar
							<br />
							<em>Pandey.</em>
						</h1>
						<b>Full-Stack Developer & AI Enthusiast</b>
						<p>
							I study computer science at SLIET Longowal and explore how backend
							systems and AI work together.
						</p>
						<div className="actions">
							<a className="btn fill" href="#projects">
								Explore projects <ArrowDown size={17} />
							</a>
							<a className="btn" href="#contact">
								Get in touch
							</a>
						</div>
						<Social />
					</div>
				</section>
				<Block
					label="01 About me"
					title="Curious by nature."
					accent="An engineer in the making."
				>
					<div className="columns">
						<div>
							<p>
								I’m Aditya Kumar Pandey, a second-year Computer Science and
								Engineering student at SLIET Longowal.
							</p>
							<p>
								I learn best by experimenting. I like taking an idea apart,
								changing one thing and seeing what happens.
							</p>
							<p>
								I want to become a software engineer who builds reliable systems
								that make everyday tasks easier.
							</p>
							<p>
								Away from my keyboard, I enjoy gaming, reading books and
								watching anime.
							</p>
						</div>
						<div>
							{[
								["Degree", "B.Tech in CSE"],
								["Batch", "2025–2029"],
								["Focus", "Backend & Generative AI"],
								["Status", "Open to internships"],
							].map(([k, v]) => (
								<div className="pair" key={k}>
									<code>{k}</code>
									<span className={k === "Status" ? "status" : ""}>{v}</span>
								</div>
							))}
						</div>
					</div>
					<small className="mt-14 mb-5">What I’m curious about</small>
					{interests.map(([k, v], i) => (
						<div className="interest" key={k}>
							<code>0{i + 1}</code>
							<b>{k}</b>
							<span>{v}</span>
						</div>
					))}
				</Block>
				<Block
					label="02 Technical skills"
					title="How I work"
					accent="with software."
				>
					<Skills />
				</Block>
				<Block label="03 Projects" title="Selected" accent="work.">
					{projects.map(([name, type, stack, path, desc, lesson], i) => (
						<article className="columns project" key={path}>
							<ProjectArt index={i} />
							<div>
								<small>
									0{i + 1} / {type}
								</small>
								<h3>{name}</h3>
								<p>{desc}</p>
								<code>{stack}</code>
								<details>
									<summary>What I learned</summary>
									<p>{lesson}</p>
								</details>
								<a href={`${links.GitHub}/${path}`}>View source {arrow}</a>
							</div>
						</article>
					))}
				</Block>
				<Block label="04 Coding profiles" title="Where I write" accent="code.">
					<div className="columns profiles">
						{["GitHub", "LeetCode"].map((title, i) => (
							<div key={title}>
								<h3>
									{i ? <Code2 /> : <Terminal />} {title}
								</h3>
								<code>@{username}</code>
								<p>
									{i
										? "I practise algorithms in C++ and look for ways to make my solutions faster or simpler."
										: "Explore the source code behind my APIs, web apps and AI experiments."}
								</p>
								<a
									href={i ? links.LeetCode : `${links.GitHub}?tab=repositories`}
								>
									{i
										? "View solving activity"
										: count === null
											? "Browse repositories"
											: `Browse ${count} public repositories`}
									{arrow}
								</a>
							</div>
						))}
					</div>
				</Block>
				<Explore />
				<Block label="06 Education" title="My academic" accent="journey.">
					<div className="academic">
						<div>
							{education.map(([date, name, school, score]) => (
								<div key={date} className="milestone">
									<small>{date}</small>
									<h3>
										{name}
										<span>{score}</span>
									</h3>
									<span>{school}</span>
								</div>
							))}
						</div>
						<div className="numbers">
							<Score />
							First-year CGPA
							<hr />
							<div>≈35,000</div>JEE Main 2025 rank
						</div>
					</div>
				</Block>
				<Block label="07 Hackathons" title="Beyond the" accent="classroom.">
					<div className="columns events">
						{events.map(([name, status, description], i) => (
							<article key={name}>
								<EventArt ir={i === 1} />
								<small>2026 / {status}</small>
								<h3>{name}</h3>
								<p>{description}</p>
								{i === 1 && (
									<a href="/certificate.pdf" target="_blank" rel="noreferrer">
										View participation certificate {arrow}
									</a>
								)}
							</article>
						))}
					</div>
				</Block>
				<Contact />
			</main>
			<footer className="wrap flex flex-wrap items-center justify-between gap-6">
				<a href="#home" className="logo">
					aditya.
				</a>
				<span>
					© {new Date().getFullYear()} Aditya Kumar Pandey · Always learning.
					Always building.
				</span>
				<a href="#home">
					Back to top <ArrowUp size={17} />
				</a>
			</footer>
		</MotionConfig>
	);
}
