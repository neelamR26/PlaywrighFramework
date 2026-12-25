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
  1  | import { expect } from "@playwright/test";
  2  | 
  3  | class BasePage {
  4  |   constructor(page) {
  5  |     this.page = page;
  6  |   }
  7  | 
  8  |   async goto(path = "/") {
  9  |     await this.page.goto(path);
  10 |   }
  11 | 
  12 |   // Safe click: wait until visible, THEN click
  13 |   async click(element) {
  14 |     // const element = this._resolve(locator);
  15 |     await element.waitFor({ state: "visible" });
  16 |     await element.click();
  17 |   }
  18 | 
  19 |   // Safe fill: wait until visible, THEN type
  20 |   async fill(element, text) {
  21 |     // const element = this._resolve(locator);
> 22 |     await element.waitFor({ state: "visible" });
     |                   ^ Error: locator.waitFor: Test ended.
  23 |     await element.fill(text);
  24 |   }
  25 | 
  26 |   async getText(element) {
  27 |     // const element = this._resolve(locator);
  28 |     await element.waitFor({ state: "visible" });
  29 |     return (await element.innerText()).trim();
  30 |   }
  31 | }
  32 | 
  33 | export default BasePage;
  34 | 
```