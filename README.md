# winter-snow ❄️

A winter look for the Claude desktop app. Light snow falls behind the conversation, snow piles up on your message bubbles and on top of the message box, and Clawd sits in the snow wearing a red knit hat.

Claude デスクトップアプリを冬仕様にする mod です。会話の後ろで雪がぱらぱら降り、自分の吹き出しと入力欄の上に雪が積もり、ニット帽をかぶった Clawd が雪の上に座ります。

## What it does / 入っているもの

- **Backdrop**: a snowy landscape with light snowfall in three depths. Pale winter sky in light mode, a moonlit night in dark mode.
  背景：3層の雪がぱらぱら降る雪景色。ライトモードは冬の空、ダークモードは月夜。
- **Message bubbles**: your own messages get a cap of snow on top.
  吹き出し：自分が送ったメッセージの上に雪が乗ります。
- **Message box**: a snowdrift stands on the top edge of the message box, with pixel-art Clawd in a knit hat at the right end (desktop app, Code tab).
  入力欄：入力欄の上辺に雪が積もり、右端にドット絵のニット帽 Clawd が座ります（デスクトップアプリの Code タブ）。
- **Colors**: a cool snowy palette for both light and dark mode.
  配色：ライト・ダーク両方の冬らしい配色。

The terminal draws none of this; the look is for the desktop app.
ターミナルでは何も描きません（デスクトップアプリ向けです）。

## Install / 入れ方

At the prompt of a terminal session:

```
/plugin install winter-snow --marketplace dntrsan/claude-winter-skin
```

Answer `y` to add the marketplace, then pick a scope (the user scope is first; press Enter).

From a shell:

```
claude plugin install winter-snow --marketplace dntrsan/claude-winter-skin
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `dntrsan/claude-winter-skin`, then **Add plugin**.

A plugin installed at the user scope loads in the desktop app's sessions too.

## Notes / 補足

- The snow on the message box uses the space beside the message box, which the desktop app offers in the Code tab only. The backdrop, bubbles and colors work in the other desktop views as well.
  入力欄の雪は Code タブでだけ出ます。背景・吹き出し・配色はほかの画面でも効きます。
- With reduced motion turned on, the snow stays still.
  OS でアニメーションを減らす設定にしていると、雪は止まった状態で表示されます。
- Clawd is Anthropic's mascot. This is an unofficial fan-made mod, not made or endorsed by Anthropic.
  Clawd は Anthropic のマスコットです。この mod は非公式のファンメイドです。
- The palette in `hooks/colors.js` was worked out once with `makeColors` from Claude Code's plugin-authoring skill and is kept as plain data, so a new session has nothing to compute before the look appears.
  配色は一度だけ計算して、値をそのまま持たせています。セッションを開くたびに計算し直さないので、見た目が早く出ます。

## License

MIT (see [LICENSE](LICENSE)).
