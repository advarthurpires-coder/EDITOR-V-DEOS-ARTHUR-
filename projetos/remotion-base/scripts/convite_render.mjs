// Render 4K em trechos retomáveis pela API: node convite_render.mjs <pasta> [trechos] [escala]
import { bundle } from "@remotion/bundler"; import { selectComposition, renderMedia } from "@remotion/renderer"; import fs from "fs"; import path from "path";
const [T, lista = "0,1,2,3,4,5,6,7,8", esc = "2"] = process.argv.slice(2); fs.mkdirSync(T, { recursive: true });
const inputProps = JSON.parse(fs.readFileSync("public/convite/props.json")); const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") }); const composition = await selectComposition({ serveUrl, id: "ConviteCasamento", inputProps, browserExecutable });
for (const i of lista.split(",").map(Number)) { const f = `${T}/t${i}.mp4`; if (fs.existsSync(f)) continue; const t0 = Date.now(); let u = 0;
  await renderMedia({ serveUrl, composition, inputProps, codec: "h264", outputLocation: `${T}/p${i}.mp4`, frameRange: [i * 150, i * 150 + 149], scale: +esc, muted: true, crf: 14, x264Preset: "fast", jpegQuality: 95, colorSpace: "bt709", concurrency: 4, timeoutInMilliseconds: 180000, browserExecutable, logLevel: "error",
    onProgress: ({ renderedFrames }) => { if (renderedFrames >= u + 25) { u = renderedFrames; console.log(i, renderedFrames, ((Date.now() - t0) / 1000).toFixed(0) + "s"); } } });
  fs.renameSync(`${T}/p${i}.mp4`, f); console.log(`trecho ${i} ok`); }
process.exit(0);
