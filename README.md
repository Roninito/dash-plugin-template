# dash-ai-plugin-template

> A starter template for building [Dash](https://github.com/Roninito/dash) plugins.

## Quick start

```bash
# 1. Clone or use this template
gh repo create my-dash-ai-plugin --template Roninito/dash-ai-plugin-template --clone
cd my-dash-ai-plugin

# 2. Rename the plugin
#    Edit index.js and change "my-dash-ai-plugin" to your plugin's name

# 3. Install into Dash
mkdir -p ~/.dash/plugins/my-dash-ai-plugin
cp index.js ~/.dash/plugins/my-dash-ai-plugin/

# 4. Restart Dash — your /hello command is live
```

## Plugin structure

A Dash plugin is a single `index.js` file that exports an object:

```
~/.dash/plugins/
└── my-dash-ai-plugin/
    └── index.js       ← your plugin
```

## Plugin API

### `initialize(context)`

Called once on load. Register your commands here.

| `context` property | Type | Description |
|---|---|---|
| `dashHome` | `string` | Path to `~/.dash` |
| `registerCommand(name, handler, opts)` | `function` | Register a `/command` |
| `runAppleScript(script)` | `function` | Run AppleScript (macOS only) |

### Registering commands

```js
context.registerCommand(
  "greet",                         // /greet
  async (args, session) => {
    return { output: "Hello!" };   // text shown in terminal
  },
  {
    description: "Greet the user",
    usage: "/greet [name]",
  }
);
```

**Handler return value:**

| Field | Type | Description |
|---|---|---|
| `output` | `string` | Text to print in the terminal |
| `action` | `string` | Special action (advanced) |
| `data` | `any` | Payload for actions (advanced) |

### Lifecycle hooks

All hooks are optional.

| Hook | When it fires |
|---|---|
| `initialize(context)` | Plugin loaded |
| `onTerminalData(data, session)` | Raw terminal output received |
| `onCommand(cmd, args, session)` | Any `/command` invoked |
| `onThemeChange(theme)` | User changes theme |
| `onSessionCreate(session)` | New terminal tab opened |
| `onSessionClose(session)` | Terminal tab closed |
| `destroy()` | Dash is quitting |

## Example: reading Dash config

```js
const fs = require("fs");
const path = require("path");

initialize(context) {
  const cfgPath = path.join(context.dashHome, "config.json");
  const config = fs.existsSync(cfgPath)
    ? JSON.parse(fs.readFileSync(cfgPath, "utf8"))
    : {};

  const aiProvider = config.ai?.provider || "ollama";
  // ...
}
```

## Publishing your plugin to the Marketplace

Dash has a built-in Plugin Marketplace that searches GitHub for repos tagged with the `dash-ai-plugin` topic. To list your plugin:

1. **Push your plugin to GitHub.**
2. **Add the `dash-ai-plugin` topic** to your repo (Settings → Topics, or via CLI):
   ```bash
   gh repo edit --add-topic dash-ai-plugin
   ```
3. **That's it.** Your plugin will appear in the Dash marketplace within minutes.

Users can install your plugin directly from inside Dash — no manual copying required.

### Recommended `package.json` fields

These fields are shown in the marketplace listing:

```json
{
  "name": "my-dash-ai-plugin",
  "version": "1.0.0",
  "description": "One-line description shown in the marketplace",
  "main": "index.js",
  "keywords": ["dash-ai-plugin"]
}
```

### Tips

- Keep `index.js` as the entry point (required by the plugin loader).
- Version your releases with git tags.
- A clear `README.md` helps users understand what your plugin does.

## License

MIT
