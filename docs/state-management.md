# 状態管理の方法の比較

2026-12-14（Issue #11）

## 目的

エディタの state（マップと、選んでいるタイル）を、これからどう持つかを決める。
これから Undo/Redo（第7回）、JSON での保存・読み込み（第8回）、拡大縮小（第9回）を足していくので、それに向いた方法を選びたい。

## 今の形

`App` が `useState` で `map` と `selectedTile` を持ち、子の部品に props で渡している。

- `Palette` には `selectedTile` と、選び直すための `setSelectedTile` を渡す
- `MapView` には `map` と、塗るための `paint` を渡す

値は上（`App`）から下へ props で渡し、変えたいことは下から関数を呼んで上に伝える。state は、それを使う部品が全部入るいちばん近い親（`App`）に置いている。

## 比べた方法

1. `useState`（今の形）
2. `useReducer`（React に入っている）
3. Zustand（外部のライブラリ）

## 観点

1. **変更が1か所に集まるか**：Undo や保存では、state がどう変わったかを全部つかむ必要がある
2. **足すもの・覚えることが少ないか**：外部のライブラリを入れると、依存と覚える書き方が増える
3. **テストしやすいか**：S1 では Undo などのロジックにテストを付ける
4. **props の受け渡しが楽か**：部品が何段にも深くなると、props を順に渡すのが大変になる

## それぞれの方法

### `useState`（今の形）

いちばんシンプルで、新しく覚えることはない。
ただ、`setMap` を呼ぶ場所は機能を足すたびに増える（今は `paint` の1か所だが、「全部消す」「Undo」などで増える）。Undo の「前のマップを履歴に積む」処理も、その場所ごとに書くことになり、書き漏れが起きやすい。
また、`paint` は `App` の中にあるので、それだけを取り出してテストできない。

### `useReducer`

state を直接変えず、「何をしたいか」を表す action（例：`{ type: "paint", x, y }`）を `dispatch` で送る。reducer という1つの関数が、今の state と action から新しい state を返す。

- state の変え方が reducer の1か所に集まる。Undo の履歴を積む処理もここに書けばよい
- reducer は React に関係しないただの関数なので、Vitest で「この state にこの action を送ると、こうなる」とテストできる
- action の型と `dispatch` という書き方を新しく覚える必要がある

### Zustand

`npm install zustand` で入れる外部のライブラリ。store に state と変える関数をまとめると、どの部品からでも props を通さずに読み書きできる。

- props を何段も渡さなくてよいのが長所。ただ、今は `App` から子へ1段渡しているだけなので、まだこの長所は効かない
- 依存が1つ増え、ライブラリ独自の書き方を覚える必要がある
- Undo は自分で作るか、別のライブラリをさらに足すことになる

## 比較表

| 観点                         | `useState`（今）     | `useReducer`       | Zustand                 |
| ---------------------------- | -------------------- | ------------------ | ----------------------- |
| 変更が1か所に集まる          | △ 機能ごとに散らばる | ◎ reducer に集まる | ○ store に集まる        |
| 足すもの・覚えることが少ない | ◎ なし               | ○ 少し             | △ ライブラリ1つと書き方 |
| テストしやすい               | △                    | ◎ ただの関数       | ○                       |
| props の受け渡しが楽         | ○ 今は1段            | ○ 今と同じ         | ◎ 要らない              |

## 結論と理由

**`useReducer` にする。**

- 第7回の Undo/Redo の処理を、reducer の1か所にまとめられる
- reducer はただの関数なので、Undo のテストが書きやすい
- React に入っているので、外部の依存が増えない

書き換えは第7回（Undo/Redo）で行う。

## 今回選ばなかったものについて

- **`useState`**：今の大きさなら十分だが、Undo を足すと変更の場所が散らばるので、第7回の前に切り替える
- **Zustand**：部品が深くなり、props を何段も渡すのが大変になったら、もう一度比べる

## 参考

- React 公式ドキュメント「useReducer」：https://react.dev/reference/react/useReducer
- React 公式ドキュメント「Extracting State Logic into a Reducer」：https://react.dev/learn/extracting-state-logic-into-a-reducer
- Zustand 公式ドキュメント：https://zustand.docs.pmnd.rs/
- Zustand の README：https://github.com/pmndrs/zustand
