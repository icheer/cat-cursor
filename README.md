# Cat Cursor

**English** · [简体中文](README.zh-CN.md)

A little black cat chases your cursor. Click and it takes a swipe. Scroll and it does a somersault. Leave the mouse still and it sits down, then curls up for a nap.

![A black cat squints and waves beside a pink ball of yarn. The toolbar below lets you switch pets and pointer styles.](demo-assets/preview.jpg)

## Try it locally

Download the whole repository and double-click [index.html](index.html) to play offline. You don't need to install anything or start a server.

The demo opens in Simplified Chinese if your browser’s preferred language is Chinese. Otherwise, it opens in English.

- **Pick a pet.** Click a portrait in the bottom toolbar, then click **Speak** to hear your pet.
- **Try a trick.** Wiggle the mouse gently from side to side to make your pet spin. Move too fast and it might trip. Open **How to play** in the top right to see its recent moves.
- **Customize the chase.** Open **Pointer** to switch to a laser dot or a ball of yarn. Under **Settings**, you can resize your pet or turn off just the purring while it sleeps.

On a phone, tap the grass to make your pet swipe or drag your finger to take it for a walk. The demo page provides touch controls and the toolbar. The standalone script responds only to mouse and scroll wheel input.

## Add Cat Cursor to your page

Place [black-cat-cursor.js](black-cat-cursor.js) next to your HTML file and add this line to `<head>`. The script creates a canvas and starts the animation automatically.

```html
<script defer fetchpriority="low" src="./black-cat-cursor.js"></script>
```

For sound effects, copy [black-cat-cursor-audio.js](black-cat-cursor-audio.js) to the same folder. In this example, an orange cat chases a ball of yarn. You'll hear the sound effects as you play, but the cat sleeps quietly.

```html
<script defer fetchpriority="low" src="./black-cat-cursor-audio.js"></script>
<script defer fetchpriority="low" src="./black-cat-cursor.js"
  data-cat-coat="orange"
  data-cat-pointer="yarn"
  data-cat-sound="no-sleep"></script>
```

`defer` lets the browser download the scripts while parsing the HTML and run them in order after parsing finishes. `fetchpriority="low"` asks the browser to give these downloads a lower priority. Downloads can still start before the page finishes loading. Use classic `<script>` tags because the two files share audio data through the global scope.

You can also configure your pet in the demo and click **Embed code** in the top right to copy the script tags. You can skip the `demo-assets/` folder.

### Initial settings

Set these attributes on the `<script>` tag that loads `black-cat-cursor.js`.

| Attribute | Default | Options |
| --- | --- | --- |
| `data-cat-coat` | `black` | Black cat (`black`), orange cat (`orange`), `dog`, `pug`, `dachshund`, `hamster`, `rabbit` |
| `data-cat-scale` | `1` | Any positive number, such as `0.75`, `1.5`, or `2`. The demo uses `1.5` on large screens. |
| `data-cat-pointer` | `dots` | Gray dots (`dots`), laser dot (`laser`), `arrow`, `ring`, `cross`, ball of yarn (`yarn`), system cursor (`default`) |
| `data-cat-cursor` | `hide` | With a custom pointer, `hide` hides the system cursor and `keep` shows both. |
| `data-cat-sound` | `on` | `on` enables all sounds, `no-sleep` disables purring during sleep, and `off` mutes everything. |

To have your pet follow the regular system cursor, set `data-cat-pointer` to `default`.

### Runtime controls

Once the main script has run, use `window.BlackCatCursor` to change settings or listen for events. If you put this code in an inline script, wait for `DOMContentLoaded` before running it.

```js
const pet = window.BlackCatCursor;

pet.setCoat("rabbit");
pet.setScale(1.5);
pet.setPointer("laser");
pet.setCursor(true);    // Hide the system cursor when using a custom pointer
pet.sound("no-sleep");
pet.meow(true);         // Make the current pet call out loudly

console.log(pet.settings());
pet.cat.on("state", ({ prev, state }) => console.log(prev, "→", state));
pet.cat.on("hit", ({ side, x, y }) => console.log(side, x, y));
```

**Changed the attributes but still seeing the old settings?** `setPointer()` and `sound()` save your choices in the browser's `localStorage`. Saved values take precedence on subsequent visits. To use the script attributes again, remove `cat-cursor-pointer` and `cat-cursor-sound` from `localStorage` and reload the page.

## Credits and permissions

The pet animations, movement logic, and sound effects come from [Cat Cursor](https://cat-cursor-xi.vercel.app/) by [@bitan_builds](https://x.com/bitan_builds). This private repository is for personal study and experimentation. The code for embedding Cat Cursor in a web page and the meadow demo were written separately for this project.

This repository includes no open-source license for the original work and has no record of permission to redistribute it. Check with the original creator before publishing, distributing, or using it commercially.
