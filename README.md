# dash-plugin-template

> A starter template for building [Dash](https://github.com/yourusername/dash) plugins.

## Quick start

```bash
# 1. Clone or use this template
gh repo create my-dash-plugin --template yourusername/dash-plugin-template --clone
cd my-dash-plugin

# 2. Rename the plugin
#    Edit index.js and change "my-dash-plugin" to your plugin's name

# 3. Install into Dash
mkdir -p ~/.dash/plugins/my-dash-plugin
cp index.js ~/.dash/plugins/my-dash-plugin/

# 4. Restart Dash — your /hello command is live
```

## Plugin structure

A Dash plugin is a single `index.js` file that exports an object:

```
~/.dash/plugins/
└── my-dash-plugin/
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

## Publishing

1. Push to GitHub with the `dash-plugin` topic
2. Users install by cloning into `~/.dash/plugins/<name>/`

## License

MIT
