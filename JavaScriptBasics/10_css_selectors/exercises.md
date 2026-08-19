# CSS Selectors Practice

## Setup
1. Open `index.html` in your browser (double-click the file, or right-click → Open With → Chrome)
2. Open DevTools (`Cmd + Option + I` on Mac)
3. Go to the **Console** tab
4. Test any selector by typing: `document.querySelector('YOUR_SELECTOR_HERE')`
   - If it finds the element, it prints the element
   - If it returns `null`, your selector is wrong

Write your answer for each question in the space provided, then verify it in the browser console.

---

## PROBLEM 1 — ID Selectors
IDs are selected with `#`



1. Write a selector for the username input field (has `id="username"`)
   Answer: document.querySelector('#username')

2. Write a selector for the login button (has `id="login-btn"`)
   Answer: document.querySelector('#login-btn')

3. Write a selector for the browser dropdown (has `id="browser-select"`)
   Answer: document.querySelector('#browser-select')

---

## PROBLEM 2 — Class Selectors
Classes are selected with `.`

1. Write a selector for the error message paragraph (has `class="error"`)
   Answer: document.querySelector('.error')

2. Write a selector for ALL navigation links (they all have `class="nav-link"`)
   Hint: this will match multiple elements — use `document.querySelectorAll()` to test it
   Answer: document.querySelectorAll('.nav-link')

3. Write a selector for the success message (has `class="success"`)
   Answer: document.querySelector('.success')

---

## PROBLEM 3 — Attribute Selectors
Match elements by an attribute value using `[attribute="value"]`

1. Write a selector for the input with `type="password"`
   Answer: document.querySelector('[type="password"]')

2. Write a selector for the button with `data-testid="run-smoke"`
   Answer: document.querySelector('[data-testid="run-smoke"]')

3. Write a selector for the card div with `data-suite="regression"`
   Answer: document.querySelector('[data-suite="regression"]')

---

## PROBLEM 4 — Combining Selectors
You can combine tag, class, and attribute selectors together (no space between them)

1. Write a selector that matches a `<button>` tag that ALSO has class `run-btn`
   Hint: `tagname.classname`
   Answer: document.querySelector('button.run-btn')

2. Write a selector that matches a `<tr>` tag that ALSO has class `row-fail`
   Answer: document.querySelector('tr.row-fail')

3. Write a selector that matches an `<input>` tag that ALSO has `type="checkbox"`
   Answer: document.querySelector('input[type="checkbox"]')

---

## PROBLEM 5 — Descendant Selectors (parent → child)
A space between two selectors means "find this INSIDE that" — e.g. `.card h3` means "find an h3 inside any element with class card"

1. Write a selector that finds all `<td>` elements inside `#results-table`
   Answer: document.querySelectorAll('#results-table td')

2. Write a selector that finds the `<button>` inside `#login-form`
   Answer: document.querySelectorAll('#login-form button')

3. Write a selector that finds all `<p>` tags inside `.card` elements
   Answer: document.querySelectorAll('.card p')

---

## PROBLEM 6 — nth-child (finding a specific row/item)
`:nth-child(n)` selects the nth element among its siblings

1. Write a selector for the SECOND row in the table body (`tbody tr:nth-child(?)`)
   Answer: document.querySelector('tbody tr:nth-child(2)')

2. Write a selector for the FIRST `.card` div
   Hint: `.card:nth-child(?)` — careful, check what position it's actually in among its siblings
   Answer: document.querySelector('div div:nth-child(1)')

3. Write a selector for the THIRD nav link
   Answer:  document.querySelector('nav a:nth-child(3)')

---

## Bonus — Playwright-style thinking
In real Playwright, you're encouraged to use `getByRole`, `getByText`, `getByTestId` instead of raw CSS when possible, because they're more readable and resilient to design changes.

Just answer in words (no code):

1. Which element would you target with `getByTestId("run-smoke")`?
   Answer: this will target the "run suite" button in the smoke tests section


2. Which element would you target with `getByText("Login")`?
   Answer: It will target the Login button

3. Why might `getByTestId` be more reliable than a CSS class selector like `.btn-primary`?
   Answer: Becuase there might be other buttons with the classname btn-primary
