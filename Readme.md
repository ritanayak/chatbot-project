# Simple Rule-Based Chatbot (JavaScript)

A lightweight chatbot built with plain HTML, CSS, and JavaScript — no installs, frameworks, or external libraries required. It runs entirely in your web browser.

This is the JavaScript counterpart to a Python console version of the same chatbot.

## Features

- Pattern-matching responses using regular expressions
- Simple, styled chat interface with message bubbles
- Randomized replies for more natural-feeling conversation
- Captures and reuses information from user input (e.g., remembers your name)
- Graceful exit on `quit`, `exit`, or `bye` (disables input)
- Easily extendable — add new rules without touching the core logic

## Project Structure

\```
project-folder/
├── index.html   # Page structure and chat UI
├── style.css    # Styling for the chat window and messages
└── script.js    # Chatbot logic (rules and matching)
\```

All three files must be in the same folder, since `index.html` links to `style.css` and `script.js` by filename.

## Requirements

- A modern web browser (Chrome, Firefox, Edge, Safari, etc.)
- No installations, build tools, or dependencies needed

## Getting Started

### 1. Clone the repository

\```bash
git clone <your-repo-url>
cd <your-repo-folder>
\```

### 3. Chat!

Type a message in the input box and press **Enter** or click **Send**.

## Example Inputs to Try

| Input                      | Expected response type                  |
|-----------------------------|------------------------------------------|
| `hello`, `hi`, `hey`        | Greeting                                  |
| `how are you`               | Status reply                              |
| `my name is <name>`         | Personalized greeting using your name     |
| `what is your name`         | Bot introduces itself                     |
| `thank you` / `thanks`      | Acknowledgement                           |
| `tell me a joke`            | Random joke                               |
| Any sentence ending in `?`  | Generic "interesting question" response   |
| Anything else               | Random fallback response                  |
| `quit` / `exit` / `bye`     | Ends the conversation, disables input     |

## How It Works

The chatbot's behavior is defined in `script.js`:

- **`RULES`** — an array of `{ pattern, responses }` objects. Each `pattern` is a regular expression; if user input matches it, a random response from `responses` is returned. Captured groups (e.g., a name) can be inserted into responses using `{0}`, `{1}`, etc.
- **`DEFAULT_RESPONSES`** — fallback replies used when no rule matches.
- **`EXIT_WORDS`** — words that end the conversation (`quit`, `exit`, `bye`, `goodbye`).

The `getResponse()` function checks user input against each rule in order and returns the first match, or a random default response if nothing matches. The `addMessage()` and `handleUserInput()` functions handle displaying messages and wiring up the input box/button.

## Customizing

To add new responses, add a new object to the `RULES` array in `script.js`:

\```javascript
{ pattern: /your regex here/i, responses: ["Reply 1", "Reply 2"] }
\```

Patterns are checked in order, so place more specific rules above more general ones (e.g., the catch-all `?` pattern is placed last).

To change the look and feel, edit `style.css` (colors, sizes, fonts, layout, etc.).

## Possible Improvements

- Add conversation memory/context across multiple turns
- Integrate with an AI API (e.g., Claude) for more dynamic, natural responses
- Add typing indicators or message timestamps
- Expand the rule set with more topics and synonyms

## License

This project is open source and available for personal or educational use. Feel free to modify and extend it.
