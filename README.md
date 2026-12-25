# Geisterhand for Claude

Geisterhand ("ghost hand") gives Claude its own hidden Windows desktop. Claude opens programs and websites there, reads them as text, clicks and types. You keep your mouse, your keyboard and your screen.

This plugin connects Claude to the Geisterhand program and brings a skill that explains how to use it. **The program itself is not part of this plugin.** You download it once, see below.

## What you need

- Windows 10 or 11, 64 bit (tested on one PC with Windows 11 so far)
- Claude Code, or Cowork running on that PC. In a plain chat only the skill loads, not the connection.

## Set up

1. Download `geisterhand.exe` (Geisterhand Ultra, 0.14.0 or later) from the [latest release](https://github.com/Boschkoo/geisterhand-ultra/releases/latest). The release page lists its SHA-256 checksum. The file is not signed, so Windows may warn you the first time.
2. Put it at `C:\Geisterhand\geisterhand.exe`. In Claude Code you can choose another place and enter the path when the plugin asks for it.
3. Start it once and choose which screen Geisterhand may use.
4. Install this plugin and start a new session. In Claude Code: `/plugin install geisterhand --marketplace Boschkoo/geisterhand-plugin`

## Try it

- "Open the weather page for Berlin on the hidden screen and tell me tomorrow's forecast."
- "Start Notepad on the hidden screen, write a shopping list with five items and read it back to me."
- "Look up today's weather for London, Berlin and Tokyo and put it into a spreadsheet, without disturbing me."

## Please read before using it

Geisterhand gives Claude wide access to your PC. By default it can reach every window you can, except password managers and crypto wallets, which are blocked from the start.

- It is not a sandbox. The block list and the built-in protection inside Geisterhand protect against accidents only.
- Password fields are neither read nor filled in. You sign in yourself. After that, Claude can use that session too.
- Windows security prompts can never be answered by Claude.
- Admin mode is off by default. Only you can switch it on, and it ends after an hour.
- `Ctrl + Alt + Pause` stops Claude at once while the Geisterhand window is running.
- The skill tells Claude to ask before it sends, buys, publishes or deletes something, unless you asked for exactly that.

## What this plugin runs

It starts one local program, the `geisterhand.exe` you downloaded, with the arguments `mcp --sprache en`. It downloads nothing, has no hooks and changes no Claude settings. The source code of the program is public: [Boschkoo/geisterhand-ultra](https://github.com/Boschkoo/geisterhand-ultra).

## Privacy

The current version of Geisterhand (0.14.0) sends nothing to its author or to any other service. The program already asks whether it may send error reports in a later version; so far nothing is sent, even if you agree. What Claude reads on the hidden screen goes to Claude as the answer to a tool call, like in every other tool. Geisterhand keeps a history and error reports on your PC in `%LOCALAPPDATA%\Geisterhand`; the history lists the steps with program and window names, typed text only as a length. You can delete that folder at any time.

## If it does not work

- **The server does not start:** check that the file is at the path you entered and that it starts with a double click.
- **Claude says it is stopped ("angehalten"):** press "Resume" in the Geisterhand window.
- **A program does not react:** games and programs that only react to the real mouse cannot be operated.

Anything else: please [open an issue](https://github.com/Boschkoo/geisterhand-ultra/issues).

## License

Made by [Boschkoo](https://github.com/Boschkoo). [MIT license](LICENSE). Geisterhand is not made or endorsed by Anthropic.
