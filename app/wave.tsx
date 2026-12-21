import { useRef, useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";

const vertex = `attribute vec2 uv;
uniform float t,scale,scroll;
uniform vec2 mouse;
varying float alpha;
void main(){
 float x=uv.x, z=uv.y;
 float a=x*8.-z*3.+t;
 float y=.72*(x-.64)+.75*(z-.5)+.19*sin(a)+.119*sin(13.*x+4.*z-t*.67)+.087*cos(z*8.-t*.75+3.*x)+scroll;
 vec2 p=vec2(x*2.-1.,y*1.5);
 vec2 d=p-mouse;
 float glow=exp(-9.*dot(d,d));
 p+=.21*d*glow;
 gl_Position=vec4(p,0.,1.);
 gl_PointSize=scale*(1.65+2.35*pow(1.-z,3.)+1.6*glow);
 alpha=(.30+.62*pow(1.-z,1.6)+.42*glow)*smoothstep(0.,.38,x);
}`;
const fragment = `precision mediump float;
varying float alpha;
uniform vec3 tint; uniform bool line;
void main(){gl_FragColor=vec4(tint,alpha*(line?.32:1.-smoothstep(.16,.5,length(gl_PointCoord-.5))));}`;
export default function Wave() {
	const [fallback, setFallback] = useState(false);
	const canvas = useRef<HTMLCanvasElement>(null),
		time = useRef(0);
	const reduce = useReducedMotion(),
		{ resolvedTheme } = useTheme();
	const [pause, set] = useState<boolean | null>(null);
	const [ready, mount] = useState(false);
	useEffect(() => mount(true), []);
	const stopped = pause ?? (ready && !!reduce);
	useEffect(() => {
		const el = canvas.current;
		if (!el) return;
		const gl = el.getContext("webgl", {
			alpha: true,
			antialias: false,
			preserveDrawingBuffer: true,
		});
		if (!gl) {
			setFallback(true);
			return;
		}
		const program = gl.createProgram();
		if (!program) return;
		for (const [type, code] of [
			[gl.VERTEX_SHADER, vertex],
			[gl.FRAGMENT_SHADER, fragment],
		] as const) {
			const s = gl.createShader(type);
			if (!s) return;
			gl.shaderSource(s, code);
			gl.compileShader(s);
			gl.attachShader(program, s);
			gl.deleteShader(s);
		}
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			setFallback(true);
			return;
		}
		// biome-ignore lint/correctness/useHookAtTopLevel: WebGL API, not a React hook.
		gl.useProgram(program);
		const buf = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, buf);
		const pos = gl.getAttribLocation(program, "uv");
		gl.enableVertexAttribArray(pos);
		gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
		const u = (k: string) => gl.getUniformLocation(program, k);
		const t = u("t"),
			mouse = u("mouse"),
			scroll = u("scroll");
		gl.uniform3fv(
			u("tint"),
			resolvedTheme === "light" ? [0.02, 0.39, 0.35] : [0.39, 1, 0.91],
		);
		gl.enable(gl.BLEND);
		gl.blendFuncSeparate(
			gl.SRC_ALPHA,
			gl.ONE_MINUS_SRC_ALPHA,
			gl.ONE,
			gl.ONE_MINUS_SRC_ALPHA,
		);
		const line = u("line");
		let segments = 0;
		let n = 0,
			frame = 0,
			last = 0,
			active = false,
			x = -3,
			y = -3,
			mx = x,
			my = y;
		function draw(now: number) {
			if (!gl || !el) return;
			if (!stopped && active) frame = requestAnimationFrame(draw);
			if (now && now - last < 30) return;
			if (now) time.current += Math.min(60, now - last) * 0.00046;
			last = now;
			mx += (x - mx) * 0.09;
			my += (y - my) * 0.09;
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.uniform1f(t, time.current);
			gl.uniform2f(mouse, mx, my);
			gl.uniform1f(scroll, stopped ? 0 : window.scrollY * 0.00023);
			gl.uniform1i(line, 1);
			gl.drawArrays(gl.LINES, n, segments);
			gl.uniform1i(line, 0);
			gl.drawArrays(gl.POINTS, 0, n);
		}
		const resize = new ResizeObserver(() => {
			const scale = Math.min(devicePixelRatio, 2),
				w = el.clientWidth;
			el.width = w * scale;
			el.height = el.clientHeight * scale;
			gl.viewport(0, 0, el.width, el.height);
			const pts = [],
				cols = Math.max(65, Math.round(w / 7)),
				rows = w < 600 ? 54 : 88;
			for (let i = 0; i <= cols; i++)
				for (let j = 0; j <= rows; j++) pts.push(i / cols, j / rows);
			n = pts.length / 2;
			for (let j = 0; j <= rows; j += 2)
				for (let i = 0; i < cols; i++)
					pts.push(i / cols, j / rows, (i + 1) / cols, j / rows);
			segments = pts.length / 2 - n;
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
			gl.uniform1f(u("scale"), scale);
			cancelAnimationFrame(frame);
			draw(0);
		});
		resize.observe(el);
		const observer = new IntersectionObserver(([entry]) => {
			active = entry.isIntersecting;
			cancelAnimationFrame(frame);
			draw(0);
		});
		observer.observe(el);
		function move(e: PointerEvent) {
			if (!el || stopped || !active) return;
			const r = el.getBoundingClientRect();
			x = (2 * (e.clientX - r.left)) / r.width - 1;
			y = 1 - (2 * (e.clientY - r.top)) / r.height;
		}
		window.addEventListener("pointermove", move);
		return () => {
			cancelAnimationFrame(frame);
			resize.disconnect();
			observer.disconnect();
			window.removeEventListener("pointermove", move);
			gl.deleteBuffer(buf);
			gl.deleteProgram(program);
		};
	}, [stopped, resolvedTheme]);
	return (
		<>
			{fallback ? (
				<div className="wave" aria-hidden="true">
					<svg
						viewBox="0 0 900 580"
						width="100%"
						height="100%"
						preserveAspectRatio="none"
						fill="none"
						stroke="var(--mint)"
						strokeDasharray="2 5"
						style={{
							animation: "float 7s ease-in-out infinite alternate",
							animationPlayState: stopped ? "paused" : "running",
						}}
						aria-hidden="true"
					>
						{Array.from({ length: 52 }, (_, i) => i).map((i) => (
							<path
								key={i + 1}
								d={`M0 ${550 - i * 3} Q240 ${265 + i * 6} 430 ${410 - i * 4} T900 ${105 + i * 5}`}
							/>
						))}
					</svg>
				</div>
			) : (
				<canvas className="wave" ref={canvas} />
			)}
			<button
				type="button"
				className="pause"
				onClick={() => set(!stopped)}
				aria-label={stopped ? "Play wave" : "Pause wave"}
			>
				{stopped ? <Play /> : <Pause />}
			</button>
		</>
	);
}
