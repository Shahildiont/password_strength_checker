# password_strength_checker

A password strength checker. It has two versions:

- `index.html`: a simple one-page web screen. This is the main version.
- `password/password_strength_checker.py`: the original Python Tkinter desktop app.

Both versions use the same rules and the same messages.

## How to run the web screen

Option 1: open `index.html` in a browser.

Option 2: start a local server in the project folder, then open http://localhost:3000:

```bash
python3 -m http.server 3000
```

## Password rules

The check tests the password in this order. It shows the first message that matches.

| Test | Message |
| --- | --- |
| Length is less than 8 | Weak : Password is too short (min 8 characters). |
| No lowercase letter `a-z` | Weak : Missing lowercase letter. |
| No uppercase letter `A-Z` | Weak : Missing uppercase letter. |
| No number `0-9` | Weak : Missing number. |
| No special character | Weak : Missing special character. |
| All tests pass | Strong : Password meets requirements. |

Special characters: `! @ # $ % ^ & * ( ) _ + - = [ ] { } | ; : , . < > / ?`

## How to run the Python app

```bash
python3 password/password_strength_checker.py
```

The Python app needs Tkinter.

## Web screen features

- Show or hide the password.
- A strength bar that fills as more rules pass.
- A checklist of the five rules, updated while you type.
- A warning when Caps Lock is on.
- A Clear button to reset the form.
- The Enter key runs the check.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Web screen markup |
| `style.css` | Web screen styles |
| `rules.js` | Password rules and messages |
| `app.js` | Page behavior |
| `favicon.svg` | Page icon |
| `tests/rules.test.js` | Node tests for the rules |
| `password/password_strength_checker.py` | Original Python app |

## Tests

The web rules have Node tests. They need Node 18 or newer.

```bash
npm test
```
