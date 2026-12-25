# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginFun.spec.js >> login using fixture
- Location: tests\LoginFun.spec.js:21:6

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.saucedemo.com/
Call log:
  - navigating to "https://www.saucedemo.com/", waiting until "load"

```

```
Error: locator.waitFor: Test ended.
Call log:
  - waiting for getByPlaceholder('Username') to be visible

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem, and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
```

# Test source

```ts
  79  | 
  80  |   /**
  81  |    * Right-click (context menu) an element.
  82  |    * @param {string|import('@playwright/test').Locator} locator
  83  |    */
  84  |   async rightClick(locator) {
  85  |     await this._resolve(locator).click({ button: "right" });
  86  |     logger.info(`Right-clicked on: ${this._describe(locator)}`);
  87  |   }
  88  | 
  89  |   /**
  90  |    * Type text character-by-character (simulates real typing).
  91  |    * @param {string|import('@playwright/test').Locator} locator
  92  |    * @param {string} text
  93  |    * @param {number} delay ms between keystrokes
  94  |    */
  95  |   async type(locator, text, delay = 50) {
  96  |     await this._resolve(locator).pressSequentially(text, { delay });
  97  |     logger.info(`Typed text into: ${this._describe(locator)}`);
  98  |   }
  99  | 
  100 |   /**
  101 |    * Clear an input field.
  102 |    * @param {string|import('@playwright/test').Locator} locator
  103 |    */
  104 |   async clear(locator) {
  105 |     await this._resolve(locator).clear();
  106 |     logger.info(`Cleared field: ${this._describe(locator)}`);
  107 |   }
  108 | 
  109 |   /**
  110 |    * Press a keyboard key on an element (e.g. 'Enter', 'Tab').
  111 |    * @param {string|import('@playwright/test').Locator} locator
  112 |    * @param {string} key
  113 |    */
  114 |   async pressKey(locator, key) {
  115 |     await this._resolve(locator).press(key);
  116 |     logger.info(`Pressed ${key} on: ${this._describe(locator)}`);
  117 |   }
  118 | 
  119 |   /**
  120 |    * Hover over an element.
  121 |    * @param {string|import('@playwright/test').Locator} locator
  122 |    */
  123 |   async hover(locator) {
  124 |     await this._resolve(locator).hover();
  125 |     logger.info(`Hovered over: ${this._describe(locator)}`);
  126 |   }
  127 | 
  128 |   /**
  129 |    * Drag one element and drop it onto another.
  130 |    * @param {string|import('@playwright/test').Locator} source
  131 |    * @param {string|import('@playwright/test').Locator} target
  132 |    */
  133 |   async dragAndDrop(source, target) {
  134 |     await this._resolve(source).dragTo(this._resolve(target));
  135 |     logger.info(
  136 |       `Dragged ${this._describe(source)} to ${this._describe(target)}`,
  137 |     );
  138 |   }
  139 | 
  140 |   /* ===== CHECKBOX / RADIO ===== */
  141 | 
  142 |   /** Check a checkbox/radio if not already checked. */
  143 |   async check(locator) {
  144 |     await this._resolve(locator).check();
  145 |     logger.info(`Checked: ${this._describe(locator)}`);
  146 |   }
  147 | 
  148 |   /** Uncheck a checkbox if checked. */
  149 |   async uncheck(locator) {
  150 |     await this._resolve(locator).uncheck();
  151 |     logger.info(`Unchecked: ${this._describe(locator)}`);
  152 |   }
  153 | 
  154 |   /** Whether a checkbox/radio is checked. */
  155 |   async isChecked(locator) {
  156 |     return this._resolve(locator).isChecked();
  157 |   }
  158 | 
  159 |   /* ===== FILE UPLOAD ===== */
  160 | 
  161 |   /**
  162 |    * Upload one or more files to a file input.
  163 |    * @param {string|import('@playwright/test').Locator} locator
  164 |    * @param {string|string[]} filePaths
  165 |    */
  166 |   async uploadFile(locator, filePaths) {
  167 |     await this._resolve(locator).setInputFiles(filePaths);
  168 |     const count = Array.isArray(filePaths) ? filePaths.length : 1;
  169 |     logger.info(`Uploaded ${count} file(s) to: ${this._describe(locator)}`);
  170 |   }
  171 | 
  172 |   /**
  173 |    * Type text into an input field.
  174 |    * @param {string|import('@playwright/test').Locator} locator
  175 |    * @param {string} text
  176 |    */
  177 |   async fill(locator, text) {
  178 |     const element = this._resolve(locator);
> 179 |     await element.waitFor({ state: "visible" });
      |                   ^ Error: locator.waitFor: Test ended.
  180 |     await element.fill(text);
  181 |     logger.info(`Filled field: ${this._describe(locator)}`);
  182 |   }
  183 | 
  184 |   /**
  185 |    * Get trimmed inner text of an element.
  186 |    * @param {string|import('@playwright/test').Locator} locator
  187 |    * @returns {Promise<string>}
  188 |    */
  189 |   async getText(locator) {
  190 |     const element = this._resolve(locator);
  191 |     await element.waitFor({ state: "visible" });
  192 |     const text = (await element.innerText()).trim();
  193 |     logger.debug(`Read text from ${this._describe(locator)}: ${text}`);
  194 |     return text;
  195 |   }
  196 | 
  197 |   /**
  198 |    * Get inner text for every element matching the locator.
  199 |    * @param {string|import('@playwright/test').Locator} locator
  200 |    * @returns {Promise<string[]>}
  201 |    */
  202 |   async getAllTexts(locator) {
  203 |     const element = this._resolve(locator);
  204 |     return (await element.allInnerTexts()).map((t) => t.trim());
  205 |   }
  206 | 
  207 |   /** Get the value of an input/textarea/select. */
  208 |   async getValue(locator) {
  209 |     return this._resolve(locator).inputValue();
  210 |   }
  211 | 
  212 |   /** Get an attribute value of an element. */
  213 |   async getAttribute(locator, attribute) {
  214 |     return this._resolve(locator).getAttribute(attribute);
  215 |   }
  216 | 
  217 |   /* ===== STATE CHECKS ===== */
  218 | 
  219 |   /**
  220 |    * Check if an element is visible (no throw).
  221 |    * @param {string|import('@playwright/test').Locator} locator
  222 |    * @returns {Promise<boolean>}
  223 |    */
  224 |   async isVisible(locator) {
  225 |     const element = this._resolve(locator);
  226 |     return element.isVisible();
  227 |   }
  228 | 
  229 |   /** Whether an element is enabled. */
  230 |   async isEnabled(locator) {
  231 |     return this._resolve(locator).isEnabled();
  232 |   }
  233 | 
  234 |   /** Whether an element is disabled. */
  235 |   async isDisabled(locator) {
  236 |     return this._resolve(locator).isDisabled();
  237 |   }
  238 | 
  239 |   /**
  240 |    * Count elements matching a locator.
  241 |    * @param {string|import('@playwright/test').Locator} locator
  242 |    * @returns {Promise<number>}
  243 |    */
  244 |   async count(locator) {
  245 |     return this._resolve(locator).count();
  246 |   }
  247 | 
  248 |   /* ===== DROPDOWNS (native <select>) ===== */
  249 | 
  250 |   /**
  251 |    * Select an option from a native dropdown by value.
  252 |    * @param {string|import('@playwright/test').Locator} locator
  253 |    * @param {string} value
  254 |    */
  255 |   async selectByValue(locator, value) {
  256 |     await this._resolve(locator).selectOption(value);
  257 |     logger.info(`Selected option "${value}" in: ${this._describe(locator)}`);
  258 |   }
  259 | 
  260 |   /** Select a dropdown option by its visible label. */
  261 |   async selectByLabel(locator, label) {
  262 |     await this._resolve(locator).selectOption({ label });
  263 |     logger.info(`Selected option "${label}" in: ${this._describe(locator)}`);
  264 |   }
  265 | 
  266 |   /** Select a dropdown option by index. */
  267 |   async selectByIndex(locator, index) {
  268 |     await this._resolve(locator).selectOption({ index });
  269 |     logger.info(
  270 |       `Selected option at index ${index} in: ${this._describe(locator)}`,
  271 |     );
  272 |   }
  273 | 
  274 |   /* ===== WAITS ===== */
  275 | 
  276 |   /**
  277 |    * Wait for an element to reach a given state.
  278 |    * @param {string|import('@playwright/test').Locator} locator
  279 |    * @param {'attached'|'detached'|'visible'|'hidden'} state
```