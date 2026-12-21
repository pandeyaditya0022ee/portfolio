import {
	Link2,
	ShoppingBag,
	ListChecks,
	MessagesSquare,
	PanelsTopLeft,
} from "lucide-react";
const icons = [Link2, ShoppingBag, ListChecks, MessagesSquare, PanelsTopLeft];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export function ProjectArt({ index }: { index: number }) {
	const Icon = icons[index];
	return (
		<div className="art" aria-hidden="true">
			<svg
				aria-hidden="true"
				viewBox="0 0 480 260"
				fill="none"
				stroke="currentColor"
			>
				{range(4).map((i) => (
					<g
						key={i}
						className="echo"
						style={{ animationDelay: `${-i}s` }}
						opacity={1 - i * 0.23}
					>
						<Icon
							x={136 + i * 15}
							y={50 - i * 3}
							width={160}
							height={160}
							strokeWidth={0.32}
						/>
					</g>
				))}
				{range(7).map((i) => (
					<path
						key={i}
						className="signal"
						style={{ animationDelay: `${i * -0.3}s` }}
						d={`M0 ${80 + i * 16}h112 M355 ${80 + i * 16}h125`}
					/>
				))}
			</svg>
		</div>
	);
}
export function FocusArt({ index }: { index: number }) {
	return (
		<div className="art diagram" aria-hidden="true">
			<svg
				aria-hidden="true"
				key={index}
				viewBox="0 0 360 220"
				stroke="currentColor"
				fill="none"
			>
				{index === 0 ? (
					range(4).map((i) => (
						<g key={i}>
							{range(4).map((j) => (
								<path
									key={j}
									className="flow"
									d={`M60 ${50 + i * 40}L180 ${35 + j * 50}L300 ${50 + i * 40}`}
								/>
							))}
							<circle cx="60" cy={50 + i * 40} r="5" />
							<circle cx="180" cy={35 + i * 50} r="5" />
							<circle cx="300" cy={50 + i * 40} r="5" />
						</g>
					))
				) : index === 1 ? (
					<>
						{[40, 110, 180].map((y) => (
							<g key={y}>
								<path className="flow" d={`M66 110H165L240 ${y}H273`} />
								<rect x="273" y={y - 18} width="64" height="36" rx="5" />
								<circle cx="287" cy={y} r="3" fill="currentColor" />
							</g>
						))}
						<rect x="15" y="90" width="51" height="40" rx="5" />
					</>
				) : (
					<>
						<path d="M42 110L120 40L230 50L310 110L230 170L120 180Z M120 40L230 170M120 180L230 50" />
						{[
							[42, 110],
							[120, 40],
							[230, 50],
							[310, 110],
							[230, 170],
							[120, 180],
						].map(([x, y], i) => (
							<circle
								className="node"
								key={x + y}
								cx={x}
								cy={y}
								r="9"
								style={{ animationDelay: `${i * 0.5}s` }}
							/>
						))}
					</>
				)}
			</svg>
		</div>
	);
}
export function EventArt({ ir }: { ir: boolean }) {
	return (
		<div aria-hidden="true" className="art event">
			<svg
				aria-hidden="true"
				viewBox="0 0 500 160"
				fill="none"
				stroke="currentColor"
			>
				{ir ? (
					<>
						{range(38).map((i) => (
							<path
								key={i}
								opacity={1 - i / 45}
								d={
									"M0 155 " +
									range(101)
										.map((k) => {
											const x = k * 5;
											return (
												"L" +
												x +
												" " +
												(145 +
													i * 0.6 -
													(1 - i / 50) *
														(100 * Math.exp(-(((x - 290) / 85) ** 2)) +
															52 * Math.exp(-(((x - 120) / 59) ** 2)) +
															14 * Math.sin(x * 0.045 + i * 0.08) +
															6 * Math.cos(x * 0.15 + i * 0.14) +
															3 * Math.sin(x * 0.41)))
											);
										})
										.join(" ")
								}
							/>
						))}
						<path className="scan" d="M0 0V160" strokeWidth="2" />
					</>
				) : (
					range(100).map((i) => {
						const a =
							3 +
							58 *
								Math.sin(i * 0.1) ** 6 *
								(0.5 + 0.5 * Math.cos(i * 1.5) ** 2);
						return (
							<path
								className="pulse"
								key={i}
								style={{ animationDelay: `${i * -0.07}s` }}
								d={`M${i * 5} ${80 - a}v${2 * a}`}
								strokeWidth="2"
							/>
						);
					})
				)}
			</svg>
		</div>
	);
}
