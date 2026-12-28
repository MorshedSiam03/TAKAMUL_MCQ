import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { buildCatalog, importDir, readCsv, tradesDir } from "./scripts/exam-catalog.mjs";

// Each build gets its own id. It is compiled into the app and also published as /version.json,
// so a device running an old copy can tell that a newer one is live (see src/lib/useAppUpdate.js).
const BUILD_ID = String(Date.now());

const publishVersion = {
  name: "publish-version",
  apply: "build",
  generateBundle() {
    this.emitFile({
      type: "asset",
      fileName: "version.json",
      source: JSON.stringify({ version: BUILD_ID }),
    });
  },
};

// "virtual:exam-catalog" and "virtual:image-credits" are made from data-import/ and public/trades/,
// so the search list never has to be updated by hand.
const virtualData = {
  "virtual:exam-catalog": buildCatalog,
  "virtual:image-credits": () => readCsv("image-credits.csv"),
};
const examCatalog = {
  name: "exam-catalog",
  resolveId: (id) => (id in virtualData ? "\0" + id : undefined),
  load(id) {
    const read = virtualData[id.slice(1)];
    if (id[0] !== "\0" || !read) return undefined;
    return `export default JSON.parse(${JSON.stringify(JSON.stringify(read()))})`;
  },
  configureServer(server) {
    server.watcher.add([importDir, tradesDir]);
    server.watcher.on("all", (_event, file) => {
      if (!file.startsWith(importDir) && !file.startsWith(tradesDir)) return;
      for (const id of Object.keys(virtualData)) {
        const module = server.moduleGraph.getModuleById("\0" + id);
        if (module) server.moduleGraph.invalidateModule(module);
      }
      server.ws.send({ type: "full-reload" });
    });
  },
};

export default defineConfig({
  define: { "import.meta.env.VITE_BUILD_ID": JSON.stringify(BUILD_ID) },
  plugins: [react(), tailwindcss(), publishVersion, examCatalog],
});
