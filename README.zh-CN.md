# Cat Cursor

[English](README.md) · **简体中文**

一只跟着鼠标跑的小黑猫。点一下鼠标，它会伸爪去拍。滚一下滚轮，它就翻个跟头。把鼠标放着不动，它会坐下，过一会儿蜷起来睡觉。

![黑猫眯着眼睛打招呼，前爪旁有一颗粉色毛线球，底栏可以切换伙伴和指针](demo-assets/preview.jpg)

## 本地试玩

下载整个仓库，双击 [index.html](index.html) 就能离线玩，无需安装依赖或启动服务器。浏览器首选语言为中文时，演示页显示简体中文，其他语言默认显示英文。

- **换个伙伴**　点击底栏头像切换动物，点「叫一声」听听它的声音。
- **试试动作**　轻轻来回晃动鼠标，它会转圈。甩得太快，它可能会摔倒。右上角「玩法」里还能查看最近的动作。
- **调整手感**　在「指针」里换成激光点或毛线球，在「设置」里调整伙伴大小，也可以单独关掉睡觉时的呼噜声。

手机上可以轻点草地让伙伴拍爪，拖动手指带它散步。触控和工具栏由演示页提供，单独引入脚本时只响应鼠标与滚轮。

## 在自己的页面里使用

把 [black-cat-cursor.js](black-cat-cursor.js) 放到 HTML 文件旁边，在 `<head>` 里加一行。脚本会自动创建画布并启动动画。

```html
<script defer fetchpriority="low" src="./black-cat-cursor.js"></script>
```

想要音效，再复制 [black-cat-cursor-audio.js](black-cat-cursor-audio.js)。下面的例子用毛线球逗橘猫，保留互动音效，关掉呼噜声。

```html
<script defer fetchpriority="low" src="./black-cat-cursor-audio.js"></script>
<script defer fetchpriority="low" src="./black-cat-cursor.js"
  data-cat-coat="orange"
  data-cat-pointer="yarn"
  data-cat-sound="no-sleep"></script>
```

使用 `defer` 时，浏览器可以边下载脚本边解析 HTML，解析完成后再按标签顺序执行脚本。`fetchpriority="low"` 提示浏览器降低脚本的下载优先级，脚本仍可能在页面加载完成前开始下载。两个文件通过全局作用域共享音效数据，请使用普通 `<script>` 标签。

也可以在演示页调好效果，点右上角的 **「接入代码」** 复制对应标签。无需复制 `demo-assets/`。

### 初始设置

以下属性写在主脚本的 `<script>` 标签上。

| 属性 | 默认值 | 可选值 |
| --- | --- | --- |
| `data-cat-coat` | `black` | 黑猫 `black`、橘猫 `orange`、小狗 `dog`、巴哥犬 `pug`、腊肠犬 `dachshund`、仓鼠 `hamster`、兔子 `rabbit` |
| `data-cat-scale` | `1` | 正数，如 `0.75`、`1.5`、`2`。演示页在大窗口下使用 `1.5` |
| `data-cat-pointer` | `dots` | 灰点 `dots`、激光 `laser`、箭头 `arrow`、圆环 `ring`、十字 `cross`、毛线球 `yarn`、系统指针 `default` |
| `data-cat-cursor` | `hide` | 使用自定义指针时，`hide` 隐藏系统指针，`keep` 同时显示两种指针 |
| `data-cat-sound` | `on` | `on` 全部开启，`no-sleep` 关闭呼噜声，`off` 静音 |

只想让小动物跟着原来的鼠标箭头走，把 `data-cat-pointer` 设为 `default` 即可。

### 运行时控制

主脚本执行后，可以通过 `window.BlackCatCursor` 修改设置或监听动作。如果把下面的代码写在内联脚本中，请等到 `DOMContentLoaded` 事件触发后再运行。

```js
const pet = window.BlackCatCursor;

pet.setCoat("rabbit");
pet.setScale(1.5);
pet.setPointer("laser");
pet.setCursor(true);    // 使用自定义指针时隐藏系统指针
pet.sound("no-sleep");
pet.meow(true);         // 让当前伙伴大声叫一下

console.log(pet.settings());
pet.cat.on("state", ({ prev, state }) => console.log(prev, "→", state));
pet.cat.on("hit", ({ side, x, y }) => console.log(side, x, y));
```

**改了标签却没生效？** `setPointer()` 和 `sound()` 会把选择保存在浏览器的 `localStorage` 中，下次加载时优先使用。要重新读取标签里的值，清除 `cat-cursor-pointer` 和 `cat-cursor-sound` 后刷新页面。

## 来源与授权

小动物的动画、动作控制和音效来自 [@bitan_builds](https://x.com/bitan_builds) 的 [Cat Cursor](https://cat-cursor-xi.vercel.app/)。这个私人仓库用于个人学习和试玩，另行编写了网页接入代码和草地演示页。

本仓库未附带原作的开源许可证，也没有记录表明已获得再分发授权。如需公开发布、分发或商用，请先向原作者确认授权范围。
