// Quadros de conferência: node scripts/convite_quadros.mjs <saida> <escala> <seg,seg,...>
import { bundle } from "@remotion/bundler"; import { openBrowser, selectComposition, renderStill } from "@remotion/renderer"; import fs from "fs"; import path from "path";
const [out, esc, lista] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const inputProps = JSON.parse(fs.readFileSync("public/convite/props.json")); const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") }); const b = await openBrowser("chrome", { browserExecutable });
const composition = await selectComposition({ serveUrl, id: "ConviteCasamento", inputProps, puppeteerInstance: b, browserExecutable });
const q = lista.split(","); const um = async () => { for (let s; (s = q.shift()); ) await renderStill({ serveUrl, composition, inputProps, frame: Math.min(1349, Math.round(s * 30)), output: `${out}/${(+s).toFixed(2).padStart(5, "0")}.png`, scale: +esc, puppeteerInstance: b, browserExecutable, onBrowserLog: (l) => l.type === "error" && console.log(l.text) }); };
await Promise.all([um(), um()]); await b.close({ silent: true }); process.exit(0);
