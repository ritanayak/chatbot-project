# Simple Rule-Based Chatbot (JavaScript)

A lightweight chatbot built with plain HTML, CSS, and JavaScript — no installs, frameworks, or libraries required. It runs entirely in your web browser.

## Project Files

```
project-folder/
├── index.html   # Page structure and chat UI
├── style.css    # Styling for the chat window and messages
└── script.js    # Chatbot logic (rules and matching)
```

All three files must be in the **same folder** for the chatbot to work, since `index.html` links to `style.css` and `script.js` by filename.

## How to Run It

1. Make sure all three files (`index.html`, `style.css`, `script.js`) are saved in the same folder.
2. Open `index.html` in a web browser:
   - **Easiest:** Double-click `index.html` in your file explorer.
   - **In VS Code:** Right-click `index.html` in the Explorer panel and select **"Open with Live Server"** (requires the free "Live Server" extension), or reveal it in your file explorer and double-click it.
3. The chatbot interface will load with a greeting message.

## How to Use It

Type a message in the input box and press **Enter** or click **Send**. Try these to see the bot's responses:

| You type              | Bot responds with...                          |
|-----------------------|------------------------------------------------|
| `hello`               | A greeting                                      |
| `my name is Alex`     | "Nice to meet you, Alex!"                      |
| `thank you`           | "You're welcome!"                              |
| `tell me a joke`      | A random joke                                   |
| `what's your name?`   | Bot introduces itself / generic question reply |
| `quit`, `exit`, `bye` | A goodbye message, then the chat input disables |
| Anything else         | A generic fallback response                     |

## How It Works

The chatbot uses **pattern matching** (regular expressions) defined in `script.js`:

- `RULES` — a list of patterns and their possible responses.
- `DEFAULT_RESPONSES` — fallback replies when no pattern matches.
- `EXIT_WORDS` — words that end the conversation.

When you send a message, `getResponse()` checks your text against each rule in order and returns a matching reply (or a random fallback if nothing matches).

## Customizing

To add new responses, add a new object to the `RULES` array in `script.js`:

```javascript
{ pattern: /your regex here/i, responses: ["Reply 1", "Reply 2"] }
```

To change the look and feel, edit `style.css` (colors, sizes, fonts, etc.).



