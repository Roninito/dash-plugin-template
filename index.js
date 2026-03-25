/**
 * my-dash-plugin
 *
 * A plugin for Dash — the extensible terminal app.
 * Drop this folder into ~/.dash/plugins/my-dash-plugin/ to install.
 *
 * Rename "my-dash-plugin" throughout to match your plugin's name.
 */

module.exports = {
  /** Unique plugin name (used as ID — no spaces) */
  name: "my-dash-plugin",
  version: "1.0.0",

  /**
   * Internal state — put anything your plugin needs to persist
   * across calls here (e.g. API clients, cached data, config).
   */
  state: {},

  // ─── Initialization ────────────────────────────────────────────────────────

  /**
   * Called once when Dash loads the plugin.
   *
   * @param {object} context
   * @param {string}   context.dashHome       - path to ~/.dash
   * @param {function} context.registerCommand - register a /command
   * @param {function} context.runAppleScript  - run AppleScript (macOS only)
   */
  initialize(context) {
    // Store anything from context you'll need later
    this.state.dashHome = context.dashHome;

    // Register one or more slash commands
    context.registerCommand(
      "hello",                          // users type /hello
      async (args, session) => {
        const name = args.join(" ").trim() || "world";
        return { output: `Hello, ${name}! 👋` };
      },
      {
        description: "Say hello",
        usage: "/hello [name]",
      }
    );

    // Register as many commands as you like
    // context.registerCommand("another", handler, opts);
  },

  // ─── Lifecycle hooks ───────────────────────────────────────────────────────
  // All hooks are optional — remove any you don't use.

  /**
   * Called for every chunk of raw terminal output.
   * Use this to monitor or react to terminal activity.
   *
   * @param {string} data    - raw terminal bytes
   * @param {object} session - the active terminal session
   */
  onTerminalData(data, session) {},

  /**
   * Called when any /command is invoked (even ones registered by other plugins).
   * Use this as a passive observer — return nothing.
   *
   * @param {string}   cmd     - command name (without /)
   * @param {string[]} args    - command arguments
   * @param {object}   session - the active terminal session
   */
  onCommand(cmd, args, session) {},

  /**
   * Called when the user switches themes.
   *
   * @param {object} theme - the new theme object
   */
  onThemeChange(theme) {},

  /**
   * Called when a new terminal session (tab) is created.
   *
   * @param {object} session
   */
  onSessionCreate(session) {},

  /**
   * Called when a terminal session (tab) is closed.
   *
   * @param {object} session
   */
  onSessionClose(session) {},

  /**
   * Called when Dash is quitting. Clean up timers, connections, etc.
   */
  destroy() {},
};
