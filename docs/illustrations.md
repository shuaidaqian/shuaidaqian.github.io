# 首页插画

使用内置 imagegen 生成一张四宫格透明插画，保留原始透明度并转为 WebP，项目文件为 [stickers.webp](../assets/img/stickers.webp)。CSS 通过背景定位选取四个象限。四张图分别对应实习与项目、学校与科研、博客与文章、兴趣爱好。首页人物使用原来的 `portrait-sticker.webp`，关于页使用原来的 `avatar.png`。

## 生成插画使用的完整提示词

```text
Use case: illustration-story
Asset type: one square transparent PNG sprite atlas for the section links on a personal website. A strict 2 by 2 invisible grid with exactly four individual, isolated hand-drawn illustrations, centered at (25%,25%), (75%,25%), (25%,75%), (75%,75%). Equal visual weight, each composition fits comfortably in its own quadrant with a fully transparent margin all around. Keep a transparent cross of empty space between cells. No panel lines.
Art direction: Charming collectible doodles for a designer's analog paper journal. Expressive, confident and a little wonky, lo-fi Japanese stationery illustration with chunky uneven near-black marker outlines, colored pencil texture and bold, simple flat pastel gouache color fills. Very graphic silhouettes, deliberate black details and tactile print grain. Slightly rotated in lively 3/4 views. A few little four-point yellow sparkles and small black expressive motion ticks close to each object. Cream highlights. No lettering, numbers, logos, gradients, realistic lighting, drop shadows, white border, background or base shape. No people.
Top left ONLY: a chunky vintage ivory desktop computer facing slightly right with a periwinkle blue CRT screen with a big simple happy pixel smile, matching small keyboard in front, loose curly cord mouse beside it.
Top right ONLY: a playful mint and ivory parabolic radio telescope dish pointed up and right on a chunky dark swivel mount, receiving three golden radio signal arcs and a single little orbiting yellow ringed planet above.
Bottom left ONLY: a lively open butter-yellow spiral bound journal with off-white pages full of little ink squiggles, a hot coral pencil resting diagonally across it and two blue and pink page flags.
Bottom right ONLY: a fun analog compact camera with a salmon and coral red body, ivory top, large charcoal lens with light blue glint, looping black wrist strap, and two small black musical notes floating near it.
All four subjects should occupy about 76% width and 64% height of each of their invisible square cells, not touching edges, on true alpha transparency.
```

## 其他素材

- [sun.svg](../assets/img/sun.svg) 用于导航和网站图标。
- [doodles.svg](../assets/img/doodles.svg) 和 [star.svg](../assets/img/star.svg) 分层放置在人物前后。头像仍是独立按钮。
- [paper.svg](../assets/img/paper.svg) 提供纸纹，使用本地的 SVG 滤镜生成。
- 英文手写体使用 Caveat Bold。中文标题使用 Noto Sans SC Black 子集，其他字符由系统字体显示。两款字体由 Fontsource 提供，授权文本保存在 `assets/fonts`。
