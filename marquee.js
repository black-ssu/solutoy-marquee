const DEFAULT_PROJECT = {
	version: 1,
	settings: {
		debug: true,
		playing: true,
		speed: -0.7,
		count: 100,
		size: 1.1,
		rotation: 90,
		imageDepth: 0.015,
		roundness: 0,
		hoverEnabled: true,
		hoverLift: 0.3,
		hoverDuration: 0.25,
		hoverSpeed: 0.2,
		carouselDrag: true,
		followCurve: true,
		showPath: false,
		showImages: false,
		loop: false,
		linkedHandles: true,
		snap: false,
		fog: false,
		fogColor: "#ffffff",
		fogNear: 300,
		fogFar: 400,
		glass: true,
		glassBlur: 2.2,
		glassEdge: 0.11,
		glassFade: 0.23,
		glassSheen: 0.05,
	},
	points: [
		{
			anchor: [-12.92424418315724, 3.135348855002836, 0.08679830856942972],
			incoming: [-16.82099957566225, 1.729686559222574, -0.03211760855407819],
			outgoing: [-9.02748879065223, 4.541011150783098, 0.20571422569293762],
		},
		{
			anchor: [-5.929510246140596, 2.22982693413823, 4.170515128951735],
			incoming: [-7.91588038857749, 3.1190998098537017, 0.8488232985979947],
			outgoing: [-3.943140103703703, 1.3405540584227582, 7.4922069593054745],
		},
		{
			anchor: [0.411, 1.0009642318171599, 10.45641195791712],
			incoming: [-4.463717622015386, 1.0549642318171601, 10.45641195791712],
			outgoing: [5.285717622015386, 0.9469642318171596, 10.45641195791712],
		},
		{
			anchor: [10.629303232599268, 3.231068237392794, -0.1803716475264867],
			incoming: [4.885824806621983, 3.4756907578632337, 1.2493043039276541],
			outgoing: [16.37278165857655, 2.986445716922354, -1.6100475989806275],
		},
		{
			anchor: [16.229408614249486, 6.667294237572179, -6.059500995354771],
			incoming: [16.229408614249486, 6.667294237572179, -6.059500995354771],
			outgoing: [16.229408614249486, 6.667294237572179, -6.059500995354771],
		},
	],
};

const promptText="Set up a 3D path carousel in this project: image cards that travel along a 3D bezier path, built with React Three Fiber. It works in any React app (Vite, Next.js, Remix and so on).\r\n\r\nThis is usually an existing project, so fit in, don\u0027t take over:\r\n- First look at how the project is built: its framework, router, package manager, styling, and where components live. Follow those conventions, and add the carousel only where the user asked for it. If they didn\u0027t say where, add it as a new page or route, or a section on a page they name, and leave every other page, layout and global style alone.\r\n- Add only the carousel. Don\u0027t set a page or section background color, and don\u0027t add titles, taglines, captions, labels, hint text (\"drag to explore\", \"press D…\"), logos, headers or footers around it. The carousel sits on whatever background the page already has, and the user adds their own content.\r\n- If the project is empty, create the smallest app that can host it with the user\u0027s preferred framework (Vite + React if they have none), with a plain page that only holds the carousel.\r\n\r\n1. Get the component\r\n- Add it with the shadcn CLI, which copies the source into the project and installs `three`, `@react-three/fiber`, `@react-three/drei` and `@types/three` with the project\u0027s package manager:\r\n  ```sh\r\n  npx shadcn@latest add https://3d-path-marquee.danielpetho.com/r/path-marquee-editor.json\r\n  ```\r\n  This adds `components/path-carousel.tsx` (exports `\u003cPathCarousel /\u003e`) and the development-only path editor in `components/path-carousel-editor/` (under `src/` if the project has one). Run it with the project\u0027s runner (`pnpm dlx`, `yarn dlx` or `bunx` instead of `npx`) if that is what the project uses.\r\n- If the project has no `components.json` yet, the CLI asks to create one. Don\u0027t run `shadcn init`: it sets up Tailwind and a theme the carousel doesn\u0027t need. Instead write a minimal `components.json` at the project root, then run the command again:\r\n  ```json\r\n  { \"$schema\": \"https://ui.shadcn.com/schema.json\", \"style\": \"new-york\", \"rsc\": false, \"tsx\": true, \"tailwind\": { \"config\": \"\", \"css\": \"\", \"baseColor\": \"neutral\", \"cssVariables\": true }, \"aliases\": { \"components\": \"@/components\", \"utils\": \"@/lib/utils\" } }\r\n  ```\r\n  Set `rsc` to true for Next.js App Router, and `tsx` to false in a JavaScript project. You can delete the file afterwards.\r\n- `path-carousel.tsx` starts with a \"use client\" directive. Keep it: frameworks with React Server Components need it, and everything else ignores it.\r\n\r\n2. Set up the scene\r\n- Put the carousel in a plain container that only gives it a size (for example the full viewport height), with no background, padding or decoration. `\u003cPathCarousel /\u003e` fills its parent and creates its own transparent canvas and camera. If fog is on, set its color to the page\u0027s existing background color; never change the page to match the fog.\r\n- Use the camera, path and settings given under \"Your carousel\" at the end of this prompt (if there is none, use the component\u0027s defaults and a gentle S-shaped path). Pass `path`, `loop` and `camera` as props, and spread the options as props.\r\n- For the cards, use simple solid colors, not photos or placeholder image services. `images` takes URLs, so make each color a tiny SVG data URL and pass the list; it repeats across the cards:\r\n  ```ts\r\n  const colors = [\"#ff6b57\", \"#ffb347\", \"#ffe066\", \"#7bd389\", \"#4ecdc4\", \"#5b8def\", \"#9b7bea\", \"#f78fb3\"];\r\n  const images = colors.map((color) =\u003e `data:image/svg+xml,${encodeURIComponent(`\u003csvg xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\"\u003e\u003crect width=\"64\" height=\"64\" fill=\"${color}\"/\u003e\u003c/svg\u003e`)}`);\r\n  ```\r\n  The user can swap in real images later.\r\n\r\n3. Add live tweaks with DialKit\r\n- DialKit is a small panel of live controls: https://dialkit.dev. Follow its agent guide, https://dialkit.dev/agent, to install it and set it up for this project\u0027s framework (its styles imported once, and its panel rendered once near the root of the app).\r\n- Next to the carousel, register a DialKit panel named \"Path carousel\" with a control for each option, starting from the values under \"Your carousel\": sliders for count, speed, cardSize, rotation, depth and roundness; toggles for autoplay, alignToPath and drag; and folders for hover, glass and fog, each with an enabled toggle and its numbers. Feed the values into `\u003cPathCarousel /\u003e`, passing `false` for hover, glass or fog when its folder is turned off.\r\n\r\n4. Add the path editor, for development only\r\n- The editor lets the user reshape the path in 3D, right in their app. The shadcn command above already added it in `path-carousel-editor/`, next to `path-carousel.tsx`; its files import `../path-carousel`, so keep that layout.\r\n- It needs no new dependencies and brings its own plain CSS, so it works with any styling setup.\r\n- In development, render `\u003cPathCarouselEditor /\u003e` from `path-carousel-editor/path-editor.tsx` in place of `\u003cPathCarousel /\u003e`, with the same props. In production keep `\u003cPathCarousel /\u003e`. Use the framework\u0027s own development flag (for example `import.meta.env.DEV` in Vite, `process.env.NODE_ENV === \"development\"` in Next.js) and load the editor with a lazy or dynamic import, so it never ships in the production bundle.\r\n- Keep the path and loop in a file of their own (for example `carousel-path.ts`), so making an edit permanent means pasting into one place. The loop is part of the path: the editor closes it when the pen clicks the first point, so it is not a DialKit control.\r\n- Tell the user how to use it: press D to fly into the editor and D again (or Done) to leave. Drag anchors and handles, box-select several and move them with the gizmo, draw with the pen (P), and click the first point to close the path. Hold Space to pan and Option to orbit, press ? for every shortcut, and Cmd/Ctrl+Z to undo. Edits are saved in the browser until the path in code changes; \"Copy path\" copies `{ loop, path }` to paste into the path file.\r\n\r\n5. Check it\r\n- Run the app, open the page, and confirm the cards follow the path, fade in from the far end, and respond to dragging, scrolling and the DialKit panel.\r\n- Confirm nothing else changed: the rest of the app looks and works as before, and the carousel\u0027s page has no added background color or text.\r\n- In development, press D, drag a point and watch the cards follow it in the preview, then press D to go back.\r\n\r\nIf the shadcn command fails, the same files are at https://3d-path-marquee.danielpetho.com/r/path-marquee.json and https://3d-path-marquee.danielpetho.com/r/path-marquee-editor.json: each `files[].content` is one file to save at its `target`. If you can reach neither, build the carousel from this spec instead, with the same props:\r\n\r\nAPI: \u003cPathCarousel path images loop count speed autoplay cardSize rotation depth roundness alignToPath drag wheel intro hover glass fog camera /\u003e, where hover, glass and fog take an options object or false.\r\n\r\nPath\r\n- The path is a list of bezier anchors, each with an incoming and outgoing handle, joined into cubic segments (optionally closed into a loop).\r\n- Sample it once by arc length (about 512 evenly spaced points with tangents) so cards stay evenly spaced however the handles are pulled. Every frame, read positions from this table instead of evaluating the curve.\r\n- One shared phase moves everything: card i sits at progress (phase + i / count) mod 1. Turn each card to face along the path tangent (yaw only).\r\n\r\nCards\r\n- Each card is a rounded square plane, cover-fitting its image in a custom shader with an exact rounded-box signed distance for the corners, and three\u0027s fog chunks so far cards fade into the background.\r\n- Optional thickness: a rounded extruded slab between a front and a back image plane. The back plane is rotated 180° so the image isn\u0027t mirrored.\r\n- Frosted glass: blur the image only near the edges, strongest at the rim and easing to a sharp middle. Get the blur from the texture\u0027s mip chain (textureLod with a level that rises toward the edge, plus 8 rotated taps), not a render pass. Make the frosted edges partly see-through and add a faint milky veil and a hairline highlight, brighter along the top. With glass on, hide the slab\u0027s caps and keep its side walls, so the see-through edges show the cards behind instead of grey.\r\n- Blend only when something is actually translucent; otherwise render opaque with alpha-to-coverage corners. Switching is per draw call, so it never recompiles shaders.\r\n\r\nInteraction\r\n- Drag: pick the path point nearest the pointer on screen, then project each pointer move onto the path\u0027s on-screen direction (finite difference of projected samples) so the grabbed spot stays under the finger. Clamp big steps where the path points at the camera. Keep a little release velocity that decays, unless the pointer paused before letting go.\r\n- Wheel: each scroll adds a speed boost that decays over about a second, and its sign sets the direction. Ease into direction changes instead of flipping.\r\n- Hover: lift the hovered card and slow the whole carousel, both eased. Use a fixed-size invisible hit plane that covers the lifted card, so the hover doesn\u0027t flicker as the card rises. Drop the lift while dragging.\r\n\r\nIntro\r\n- Load every image first (one Suspense boundary), render a few frames with all cards invisible so texture uploads and shader compiles finish, then fade the cards in one by one from the far end of the path toward the camera (about 1.1 s each, staggered, the whole wave within about 1.6 s). Fade the slab together with its card.\r\n\r\nPolish\r\n- Respect prefers-reduced-motion: no autoplay, no intro, no eased lift.\r\n- Pull the camera back on narrow screens (zoom = min(1, aspect / 1.35)).\r\n- Clean up listeners, pointer capture, geometries and materials.\r\n\r\nThe full source is also on GitHub: https://github.com/danielpetho/3d-path-carousel\r\n";
const $=s=>document.querySelector(s), stage=$('main'), world=$('#world'), svg=$('svg');
const coverUrls = ["https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/geo/cover_17.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov53.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov52.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov51.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov50.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov49.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov48.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov47.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov46.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov45.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov44.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov43.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov42.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov41.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov40.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov39.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov38.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov37.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov36.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov35.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov34.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov33.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov32.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov31.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov30.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov29.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov28.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov27.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov26.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov25.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov24.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov23.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov22.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov21.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov20.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov19.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov18.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov17.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov16.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov15.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov14.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov13.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov12.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov11.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov10.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov09.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov08.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov07.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov06.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov05.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov04.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov03.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov02.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/newsam/Gc_cov01.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_33.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_32.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_31.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_30.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_29.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_28.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_27.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_26.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_25.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_24.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_23.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_22.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_21.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_20.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_19.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_18.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_17.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_16.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_15.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_14.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_13.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/hankooksa/cover_12.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov31.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov30.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov29.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov28.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov27.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov26.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov25.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov24.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov23.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov22.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov21.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov20.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov19.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov18.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov17.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov16.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov15.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov14.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov13.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov12.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRV/solwe/Fw_cov11.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/soluEconomy/solu_eco_30.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/soluEconomy/solu_eco_29.jpg","https://images-freesamimg.kyowon.co.kr/kyowonedu/KEP/images/PRD/soluEconomy/solu_eco_28.jpg"];
const bookTitles = ["솔루토이 지리 · 천재 영화감독 무스타파","솔루토이 삼국사기 삼국유사 · 삼국 시대 생활사 생생 활동북","솔루토이 삼국사기 삼국유사 · 효녀 지은","솔루토이 삼국사기 삼국유사 · 화랑들을 아낀 죽지랑","솔루토이 삼국사기 삼국유사 · 비단 치마를 주고 산 꿈","솔루토이 삼국사기 삼국유사 · 가실을 기다린 설씨 아가씨","솔루토이 삼국사기 삼국유사 · 연오랑과 세오녀","솔루토이 삼국사기 삼국유사 · 선화 공주와 마 장수","솔루토이 삼국사기 삼국유사 · 사랑을 지킨 도미의 아내","솔루토이 삼국사기 삼국유사 · 바보 온달과 평강 공주","솔루토이 삼국사기 삼국유사 · 산상왕과 주통촌 처녀","솔루토이 삼국사기 삼국유사 · 호동 왕자와 낙랑 공주","솔루토이 삼국사기 삼국유사 · 다시 태어난 대성","솔루토이 삼국사기 삼국유사 · 깨달음으로 이룬 효","솔루토이 삼국사기 삼국유사 · 용을 항복시킨 혜통","솔루토이 삼국사기 삼국유사 · 조신의 꿈","솔루토이 삼국사기 삼국유사 · 소나무 그림을 그린 솔거","솔루토이 삼국사기 삼국유사 · 불교를 널리 알린 원효","솔루토이 삼국사기 삼국유사 · 황룡사의 두 보물","솔루토이 삼국사기 삼국유사 · 이차돈의 믿음","솔루토이 삼국사기 삼국유사 · 진성 여왕과 활 잘 쏘는 거타지","솔루토이 삼국사기 삼국유사 · 새로운 세상을 꿈꾼 최치원","솔루토이 삼국사기 삼국유사 · 귀신을 용서한 처용","솔루토이 삼국사기 삼국유사 · 바다의 왕 장보고","솔루토이 삼국사기 삼국유사 · 설총이 들려준 이야기","솔루토이 삼국사기 삼국유사 · 김유신과 세 신령","솔루토이 삼국사기 삼국유사 · 계백과 싸운 관창","솔루토이 삼국사기 삼국유사 · 이사부와 거칠부","솔루토이 삼국사기 삼국유사 · 박제상의 충성","솔루토이 삼국사기 삼국유사 · 황산벌에 쓰러진 계백 장군","솔루토이 삼국사기 삼국유사 · 당나라를 떨게 한 연개소문","솔루토이 삼국사기 삼국유사 · 을지문덕과 살수 대첩","솔루토이 삼국사기 삼국유사 · 지혜로운 을파소","솔루토이 삼국사기 삼국유사 · 당나귀 귀를 가진 경문왕","솔루토이 삼국사기 삼국유사 · 임금님이 될 꿈","솔루토이 삼국사기 삼국유사 · 신비스러운 피리","솔루토이 삼국사기 삼국유사 · 바닷속에 묻힌 임금님","솔루토이 삼국사기 삼국유사 · 지혜로운 선덕 여왕","솔루토이 삼국사기 삼국유사 · 신라를 지킨 미추왕과 댓잎 군사","솔루토이 삼국사기 삼국유사 · 바다를 건너온 탈해왕","솔루토이 삼국사기 삼국유사 · 백제의 마지막 왕 의자왕","솔루토이 삼국사기 삼국유사 · 나라를 강하게 만든 무령왕","솔루토이 삼국사기 삼국유사 · 도림의 꾀에 빠진 개로왕","솔루토이 삼국사기 삼국유사 · 백제를 우뚝 세운 근초고왕","솔루토이 삼국사기 삼국유사 · 대륙을 호령한 광개토 대왕","솔루토이 삼국사기 삼국유사 · 머슴살이한 임금님","솔루토이 삼국사기 삼국유사 · 아버지를 찾아 나선 유리","솔루토이 삼국사기 삼국유사 · 황금 상자에서 나온 아이","솔루토이 삼국사기 삼국유사 · 하늘이 내린 왕과 왕후","솔루토이 삼국사기 삼국유사 · 신라를 세운 혁거세","솔루토이 삼국사기 삼국유사 · 백제를 세운 온조","솔루토이 삼국사기 삼국유사 · 고구려를 세운 주몽","솔루토이 삼국사기 삼국유사 · 개구리를 닮은 임금님","솔루토이 삼국사기 삼국유사 · 첫 나라를 연 단군 할아버지","솔루토이 한국사 · 역사 인물 누구일까?","솔루토이 한국사 · 개념 쏙쏙쏙 역사 교과서","솔루토이 한국사 · 옛날에도 총을 쐈을까?","솔루토이 한국사 · 옛날에도 세탁기를 썼을까?","솔루토이 한국사 · 옛날에도 전화를 했을까?","솔루토이 한국사 · 옛날에도 자동차를 탔을까?","솔루토이 한국사 · 옛날에도 귀신을 믿었을까?","솔루토이 한국사 · 옛날에도 부자로 살았을까?","솔루토이 한국사 · 옛날에도 약속을 잘 지켰을까?","솔루토이 한국사 · 옛날에도 결혼식을 했을까?","솔루토이 한국사 · 옛날에도 게임을 했을까?","솔루토이 한국사 · 옛날에도 학교에 다녔을까?","솔루토이 한국사 · 옛날에도 세뱃돈을 받았을까?","솔루토이 한국사 · 옛날에도 다른 나라에 갔을까?","솔루토이 한국사 · 옛날에도 회사에 다녔을까?","솔루토이 한국사 · 옛날에도 돈을 썼을까?","솔루토이 한국사 · 옛날에도 마트에 갔을까?","솔루토이 한국사 · 옛날에도 찰흙 놀이를 했을까?","솔루토이 한국사 · 옛날에도 그림을 그렸을까?","솔루토이 한국사 · 옛날에도 동요를 불렀을까?","솔루토이 한국사 · 옛날에도 책을 읽었을까?","솔루토이 한국사 · 옛날에도 귀를 뚫었을까?","솔루토이 위인 · 꿈 쑥쑥 직업 체험관","솔루토이 위인 · 나눔을 실천한 강철왕 카네기","솔루토이 위인 · 사람들의 희망이 된 사회 운동가 헬렌 켈러","솔루토이 위인 · 가난한 사람들의 어머니 테레사","솔루토이 위인 · 아프리카 작은 마을의 위대한 의사 슈바이처","솔루토이 위인 · 평화를 사랑한 화학자 노벨","솔루토이 위인 · 인도의 독립을 이끈 평화 지도자 간디","솔루토이 위인 · 노예를 해방시킨 대통령 링컨","솔루토이 위인 · 조선의 바다를 지킨 장군 이순신","솔루토이 위인 · 독립 만세 운동을 이끈 소녀 유관순","솔루토이 위인 · 우주의 진실을 밝힌 천문학자 갈릴레이","솔루토이 위인 · 사과로 우주의 힘을 밝혀낸 과학자 뉴턴","솔루토이 위인 · 수많은 생명을 구한 미생물학자 파스퇴르","솔루토이 위인 · 백성을 위해 지도를 만든 지리학자 김정호","솔루토이 위인 · 진심으로 백성을 사랑한 왕 세종 대왕","솔루토이 위인 · 소처럼 우직하게 그림을 그린 화가 이중섭","솔루토이 위인 · 비행의 꿈을 이룬 발명가 라이트 형제","솔루토이 위인 · 자연을 섬세하게 그린 화가 신사임당","솔루토이 위인 · 나라를 사랑한 시인 윤동주","솔루토이 위인 · 소박한 이웃을 그린 화가 박수근","솔루토이 위인 · 듣지 못하는 열정의 작곡가 베토벤","솔루토이 정치 경제 · 할머니의 무명천","솔루토이 정치 경제 · 델라 왕자가 만든 놀이터","솔루토이 정치 경제 · 도토리, 세계를 지켜 줘!"];
const cards=bookTitles.map((title,i)=>{
  const img=new Image();
  img.onload=()=>{
    const width=220*img.naturalWidth/img.naturalHeight;
    img.style.width=width+'px';
    img.style.marginLeft=-width/2+'px';
  };
  img.src=coverUrls[i];
  img.alt=title; img.draggable=false; img.lift=0;
  world.append(img);
  return img;
});
let points, settings, samples, length3, selected=2, editing=false, playing=true;
let phase=0, velocity=0, drag=null, hover=null, last=0, unit, focal;
const tilt=Math.atan2(3,16), c=Math.cos(tilt), s=Math.sin(tilt);
function resize(){
  focal=Math.min(innerHeight,innerWidth/1.35)/2/Math.tan(22*Math.PI/180);
  unit=focal/Math.hypot(3,16);
  stage.style.perspective=focal+'px';
  world.style.transform='rotateX('+(-tilt)+'rad)';
  if(editing) draw();
}
function project([x,y,z]){
  const k=focal/(Math.hypot(3,16)-s*y-c*z);
  return [innerWidth/2+k*x,innerHeight/2+k*(s*z-c*y)];
}
// Tabulate distance along each cubic so the covers travel at constant speed.
function rebuild(){
  samples=[]; length3=0;
  for(let i=1;i<points.length;i++){
    const a=points[i-1], b=points[i];
    for(let j=i===1?0:1;j<=200;j++){
      const t=j/200,u=1-t;
      const p=a.anchor.map((v,k)=>u**3*v+3*u*u*t*a.outgoing[k]+3*u*t*t*b.incoming[k]+t**3*b.anchor[k]);
      const prev=samples.at(-1);
      if(prev) length3+=Math.hypot(...p.map((v,k)=>v-prev.p[k]));
      samples.push({p,d:length3});
    }
  }
  if(editing) draw();
}
function sample(t){
  let lo=0,hi=samples.length-1;
  const d=t*length3;
  while(hi-lo>1){
    const mid=(lo+hi)>>1;
    if(samples[mid].d<d) lo=mid; else hi=mid;
  }
  const a=samples[lo], b=samples[hi], f=(d-a.d)/(b.d-a.d||1);
  return a.p.map((v,i)=>v+(b.p[i]-v)*f);
}
function frame(now){
  const dt=Math.min(.05,(now-last)/1000); last=now;
  if(!drag){
    phase+=dt*((playing?settings.speed*.025:0)*(hover ? .2 : 1)+velocity);
    velocity*=Math.exp(-5*dt);
  }
  cards.forEach((img,i)=>{
    img.hidden=i>=settings.count;
    if(img.hidden)return;
    const t=((i/settings.count+phase)%1+1)%1;
    const [x,y,z]=sample(t), next=sample(Math.min(1,t+.001));
    const angle=settings.rotation*Math.PI/180-(settings.followCurve?Math.atan2(next[2]-z,next[0]-x):0);
    img.lift+=((hover===img ? .3 : 0)-img.lift)*(1-Math.exp(-12*dt));
    img.style.transform='translate3d('+x*unit+'px,'+(-(y+img.lift)*unit)+'px,'+z*unit+'px) rotateY('+angle+'rad) scale('+unit*settings.size/220+')';
  });
  requestAnimationFrame(frame);
}
stage.onpointermove=e=>{
  if(drag){
    const dx=(e.clientX-drag.x)/innerWidth*.6;
    phase+=dx; velocity=dx*1000/Math.max(10,e.timeStamp-drag.time);
    drag={x:e.clientX,time:e.timeStamp};
  }else hover=e.target.tagName==='IMG'?e.target:null;
};
stage.onpointerleave=()=>hover=null;
stage.onpointerdown=e=>{
  stage.setPointerCapture(e.pointerId); hover=null; velocity=0;
  drag={x:e.clientX,time:e.timeStamp};
};
stage.onlostpointercapture=()=>drag=null;
stage.onwheel=e=>velocity-=Math.sign(e.deltaY||e.deltaX)*.09;
function draw(){
  const xy=p=>project(p).join(',');
  let markup='<polyline fill="none" stroke="#1561ff" points="'+samples.map(v=>xy(v.p)).join(' ')+'"/>';
  points.forEach((p,i)=>{
    markup+='<polyline fill="none" stroke="#1561ff" points="'+[p.incoming,p.anchor,p.outgoing].map(xy).join(' ')+'"/>';
    for(const key of ['incoming','outgoing','anchor']){
      const [x,y]=project(p[key]);
      markup+='<circle data-index="'+i+'" data-key="'+key+'" cx="'+x+'" cy="'+y+'" r="'+(key==='anchor'?8:5)+'" fill="'+(key==='anchor'&&selected===i?'#1561ff':'white')+'"/>';
    }
  });
  svg.innerHTML=markup;
}
let handle;
svg.onpointerdown=e=>{
  if(!e.target.dataset.key)return;
  selected=Number(e.target.dataset.index); handle=e.target.dataset.key;
  svg.setPointerCapture(e.pointerId); controls(); draw();
};
svg.onlostpointercapture=()=>handle=null;
function move(key,v){
  const p=points[selected],old=p[key];
  if(key==='anchor'){
    for(const k of ['incoming','outgoing'])p[k]=p[k].map((n,i)=>n+v[i]-old[i]);
  }else p[key==='incoming'?'outgoing':'incoming']=p.anchor.map((n,i)=>2*n-v[i]);
  p[key]=v; rebuild();
}
svg.onpointermove=e=>{
  if(!handle)return;
  const z=points[selected][handle][2], q=(e.clientY-innerHeight/2)/focal;
  const y=(s*z-q*(Math.hypot(3,16)-c*z))/(c-q*s);
  move(handle,[(e.clientX-innerWidth/2)*(Math.hypot(3,16)-s*y-c*z)/focal,y,z]);
};
function controls(){
  $('#ranges').replaceChildren();
  for(const [key,min,max,step] of [['speed',-3,3,.1],['count',1,100,1],['size',.2,3,.1],['rotation',0,180,1],['depth',-12,13,.1]]){
    const label=document.createElement('label'), slider=document.createElement('input');
    const a=points[selected].anchor;
    Object.assign(slider,{type:'range',min,max,step,value:key==='depth'?a[2]:settings[key]});
    label.append(key+' '+slider.value,slider);
    slider.oninput=()=>{
      label.firstChild.data=key+' '+slider.value;
      if(key==='depth'){
        const [x,y]=points[selected].anchor;
        move('anchor',[x,y,+slider.value]);
      }else settings[key]=+slider.value;
    };
    $('#ranges').append(label);
  }
  $('#follow').checked=settings.followCurve;
}
function toggle(){
  editing=!editing; hover=null;
  $('section').hidden=editing;
  if($('footer')) $('footer').hidden=editing;
  $('aside').hidden=!editing; svg.toggleAttribute('hidden',!editing);
  if(editing){controls();draw();}
}
$('#follow').onchange=e=>settings.followCurve=e.target.checked;
$('#done').onclick=$('#edit').onclick=toggle;
$('#play').onclick=()=>{playing=!playing;$('#play').textContent=playing?'Pause':'Play'};
$('#reset').onclick=()=>{
  ({points,settings}=structuredClone(DEFAULT_PROJECT));
  selected=2; phase=velocity=0; rebuild(); controls();
};
$('#copy').onclick=async()=>{
  const value=promptText+'\n\nCurrent path and settings:\n'+JSON.stringify({points,settings});
  try{
    await navigator.clipboard.writeText(value);
    $('#copy').textContent='Copied!';
    setTimeout(()=>$('#copy').textContent='Copy prompt',1500);
  }catch{window.prompt('Copy prompt',value)}
};
onkeydown=e=>{
  if(e.key.toLowerCase()==='d'||(editing&&e.key==='Escape'))toggle();
  if(e.code==='Space'&&e.target===document.body)$('#play').click();
};
onresize=resize; resize(); $('#reset').click(); requestAnimationFrame(frame);

