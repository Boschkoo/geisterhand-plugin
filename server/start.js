// Starts the geisterhand.exe that the user downloaded and connects it to Claude.
// It downloads nothing and runs nothing else.
const { spawn } = require("node:child_process");
const { existsSync } = require("node:fs");
const path = require("node:path");

const program = process.env.GEISTERHAND_EXE || "";

function stop(message) {
  console.error("Geisterhand plugin: " + message);
  process.exit(1);
}

if (process.platform !== "win32") stop("this plugin needs Windows 10 or 11.");
if (!path.isAbsolute(program) || path.basename(program).toLowerCase() !== "geisterhand.exe")
  stop("please enter the full path of geisterhand.exe in the plugin settings.");
if (!existsSync(program))
  stop(program + " was not found. Download it from https://github.com/Boschkoo/geisterhand/releases/latest");

const child = spawn(program, ["mcp", "--sprache", "en"], { stdio: "inherit", windowsHide: true });
child.on("error", (e) => stop("could not start " + program + ": " + e.message));
child.on("exit", (code) => process.exit(code ?? 1));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill());
