<div align="center">

<h1>ダイヤモンド・ガールズ・リーグ</h1>
<p><strong>Diamond Girls League · Web Play</strong></p>
<p><a href="README.md">한국어</a> · <a href="README.en.md">English</a> · <a href="README.zh-CN.md">中文</a> · <strong>日本語</strong></p>
<p>新設球団<strong>ブルーミング・スターズ</strong>の監督として選手カードをスカウトし、<br>10段階の昇降格制プロ野球リーグの頂点を目指す放置系野球球団経営シミュレーション</p>

<p>
  <a href="https://crisious.github.io/dia-girls-league-site/">
    <img src="https://img.shields.io/badge/%E2%96%B6%20%EC%A7%80%EA%B8%88%20%EB%B8%8C%EB%9D%BC%EC%9A%B0%EC%A0%80%EC%97%90%EC%84%9C%20%ED%94%8C%EB%A0%88%EC%9D%B4-ff6fae?style=for-the-badge" alt="今すぐブラウザでプレイ" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Platform-WebAssembly%20%C2%B7%20WebGL2-5ad1ff?style=flat-square&logo=webassembly&logoColor=white" alt="WebAssembly WebGL2" />
  <img src="https://img.shields.io/badge/Cards-3%2C617%EC%9E%A5-e84a78?style=flat-square" alt="イラストカード 3,617枚" />
  <img src="https://img.shields.io/badge/League-10%EB%8B%A8%EA%B3%84%20%EC%8A%B9%EA%B0%95%EC%A0%9C-2d325a?style=flat-square" alt="10段階昇降格リーグ" />
  <img src="https://img.shields.io/badge/Deploy-GitHub%20Pages-181717?style=flat-square&logo=github" alt="GitHub Pages" />
</p>

<p>
  <a href="#ゲーム紹介">ゲーム紹介</a> ·
  <a href="#主なコンテンツ">主なコンテンツ</a> ·
  <a href="#球場テーマプレビュー">球場テーマ</a> ·
  <a href="#リーグ構造">リーグ構造</a> ·
  <a href="#ウェブプレイ案内">ウェブプレイ案内</a> ·
  <a href="#リポジトリ構成とライセンス">リポジトリ構成</a>
</p>

<br />

<a href="https://crisious.github.io/dia-girls-league-site/">
  <img src="themes/gui_twilight.jpg" alt="ダイヤモンド・ガールズ・リーグ 黄昏の桜球場" width="100%" />
</a>

</div>

---

## ゲーム紹介

**ダイヤモンド・ガールズ・リーグ**は、美少女野球選手カードを収集・育成して自分だけのプロ野球球団を運営する**放置系野球マネジメントシミュレーション**です。  
インストール不要でブラウザからすぐアクセスでき、打席単位のテキスト実況と応援スタンドが躍動するシーズン試合を楽しめます。

<div align="center">
<table>
  <tr>
    <td align="center" width="25%">
      <img src="cards/0001.jpg" width="160" alt="選手カード例（投手）" /><br />
      <strong>選手カード · 投手</strong><br />
      <sub>球威・制球・球速・スタミナ・球種</sub>
    </td>
    <td align="center" width="25%">
      <img src="cards/0002.jpg" width="160" alt="選手カード例（野手）" /><br />
      <strong>選手カード · 野手</strong><br />
      <sub>3,617枚のイラスト＆限界突破</sub>
    </td>
    <td align="center" width="25%">
      <img src="cheer/00.jpg" width="160" alt="応援団チアリーダーカード例" /><br />
      <strong>応援団 · 300種</strong><br />
      <sub>5人デッキ編成のチームバフ</sub>
    </td>
    <td align="center" width="25%">
      <img src="staff/00.jpg" width="160" alt="コーチングスタッフカード例" /><br />
      <strong>コーチングスタッフ · 286種</strong><br />
      <sub>11ポストの戦略運営</sub>
    </td>
  </tr>
</table>
</div>

---

## 主なコンテンツ

| 項目 | 詳細 |
| :--- | :--- |
| **スカウト＆図鑑** | イラスト選手カード **3,617枚**とポートレート **1,113種**を収集し、重複カードで**限界突破**を行えます。獲得したカードは選手図鑑で一覧表示できます。 |
| **打席単位の実況＆采配** | テレビ中継風のホーム画面でスコアボード、応援スタンド、打席ごとのテキスト実況をリアルタイムに観戦できます。打順・守備位置・先発ローテーション・ブルペンを編成し、試合中の代打・継投や倍速ブーストを活用できます。 |
| **詳細成績＆投手球種** | 投手は球威・制球・球速・スタミナに加え、多彩な変化球を扱う**球種**ステータスを持ちます。リーグメニューの**チーム成績**から今シーズンの選手成績を任意の項目で並べ替えて分析できます。 |
| **スタッフ・応援団・施設** | 11ポストの**コーチングスタッフ（286種）**、5人デッキで組む**応援団（300種）**、最大レベル20・4グレード（基礎→拡張→最新式→プレミアム）まで増築できる**球団施設12種**でチーム戦力を底上げします。 |
| **オフライン放置＆対戦モード** | 離席中に進行した試合結果や報酬を再ログイン時にまとめて精算できます。レギュラーリーグに加え、**週間ラダー**、**PvP対戦**、**クラン活動**に参加できます。 |
| **テーマショップ・カスタマイズ** | ダイヤを使って**球場テーマ6種**やさまざまな**選手衣装テーマ**を解放し、本拠地の雰囲気やチームのビジュアルを自由にカスタマイズできます。 |

---

## 球場テーマプレビュー

テーマショップで獲得した球場テーマを適用すると、本拠地球場の昼夜・季節・近未来都市の雰囲気が変化します。

<div align="center">
<table>
  <tr>
    <td align="center" width="33%">
      <img src="themes/stadium_0.jpg" width="260" alt="ブルーミング・パーク" /><br />
      <strong>ブルーミング・パーク</strong><br />
      <sub>澄んだ青空の下の基本ホーム球場</sub>
    </td>
    <td align="center" width="33%">
      <img src="themes/stadium_1.jpg" width="260" alt="スターライト・フィールド" /><br />
      <strong>スターライト・フィールド</strong><br />
      <sub>照明塔が灯る星空のナイター球場</sub>
    </td>
    <td align="center" width="33%">
      <img src="themes/stadium_2.jpg" width="260" alt="サクラ・ガーデン" /><br />
      <strong>サクラ・ガーデン</strong><br />
      <sub>花びらが舞う春の桜球場</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="themes/stadium_3.jpg" width="260" alt="サンセット・ビーチ" /><br />
      <strong>サンセット・ビーチ</strong><br />
      <sub>海の彼方へ陽が沈む海辺の球場</sub>
    </td>
    <td align="center" width="33%">
      <img src="themes/stadium_4.jpg" width="260" alt="オーロラ・ドーム" /><br />
      <strong>オーロラ・ドーム</strong><br />
      <sub>雪原の上をオーロラが彩るドーム球場</sub>
    </td>
    <td align="center" width="33%">
      <img src="themes/stadium_5.jpg" width="260" alt="ネオン・サイバー・スタジアム" /><br />
      <strong>ネオン・サイバー・スタジアム</strong><br />
      <sub>ビル群の中心に輝く近未来球場</sub>
    </td>
  </tr>
</table>
</div>

---

## リーグ構造

レギュラーシーズンは10球団が競い合う**10段階の昇降格制リーグ**で進行します。上位5チームは**KBO方式のポストシーズン**に進出し、最終順位に応じて翌シーズンの昇格・残留・降格が決まります。

```text
チュートリアル (9G) ─▶ ルーキー (18G) ─▶ シングルA (36G) ─▶ ダブルA (36G) ─▶ トリプルA (54G)
   ─▶ チャレンジ (54G) ─▶ メジャー (108G) ─▶ マスター (108G) ─▶ エース (108G) ─▶ チャンピオン (108G)
```

<details>
<summary><strong>ゲーム画面および下部11メニューの構成を見る</strong></summary>

<br />

| メニュー | サブ画面 | 役割 |
| :--- | :--- | :--- |
| **試合** | 実況 · 過去試合 | テレビ中継風のリアルタイム観戦、ミニ実況、過去試合ログの確認 |
| **オーダー** | オーダー | 打順、守備位置、先発ローテーション、ブルペン・ベンチ編成 |
| **選手団** | 選手団 | 所持選手の育成、限界突破、詳細能力値の確認 |
| **スタッフ** | コーチングスタッフ · 応援団 | 11ポストへのコーチ配置と5人応援団デッキの編成 |
| **施設** | 球団施設 | 12種の球団施設増築と練習方針の管理 |
| **スカウト** | スカウト | 選手・コーチングスタッフ・応援団カードの獲得 |
| **図鑑** | 図鑑 | 収集した選手カードコレクションの閲覧 |
| **ショップ** | テーマショップ | 球場テーマおよび選手衣装テーマの購入・適用 |
| **リーグ** | リーグ · 成績 | シーズン順位表、日程、ポストシーズン対戦表、チーム個人成績の並び替え |
| **対戦** | ラダー · PvP対戦 | 週間ラダーへの挑戦およびプレイヤー間PvP対戦 |
| **クラン** | クラン | クラン加入および協力コンテンツ |

</details>

---

## ウェブプレイ案内

| 項目 | 内容 |
| :--- | :--- |
| **プレイURL** | [https://crisious.github.io/dia-girls-league-site/](https://crisious.github.io/dia-girls-league-site/) |
| **対応環境** | **WebGL2** に対応した最新のデスクトップ・モバイルブラウザ（Chrome、Edge、Safari、Firefox など） |
| **初回ロード** | 初回アクセス時に WebAssembly エンジン（約 11 MB）をダウンロードし、次回以降はブラウザキャッシュを利用します。 |
| **データ保存** | ログイン不要で、使用中ブラウザの `localStorage` に自動保存されます。 |

> [!IMPORTANT]
> プレイデータは**アクセスしているブラウザのローカルストレージ（`localStorage`）**にのみ保存されます。  
> ブラウザのサイトデータ／キャッシュを削除したり、シークレットモードや別端末からアクセスしたりすると既存のセーブデータを引き継げないためご注意ください。

---

## リポジトリ構成とライセンス

> [!NOTE]
> 本リポジトリには GitHub Pages 公開用の**ビルド済み静的ウェブサイト**のみが含まれています。  
> Rust / WebAssembly ゲームのソースコードは非公開の開発リポジトリで管理されています。

<details>
<summary><strong>静的デプロイのディレクトリ構成を見る</strong></summary>

<br />

| パス | 説明 |
| :--- | :--- |
| `index.html` | ウェブプレイのエントリページおよび WebAssembly ローダー |
| `pkg/` | コンパイル済み WebAssembly バイナリ（`diamond_girls_league_bg.wasm`）および JS バインディング |
| `cards/` | 選手イラストカード 3,617枚およびメタデータ（`cards.json`） |
| `portraits/` | 選手ポートレート画像 1,113種 |
| `staff/` | コーチングスタッフカードイラスト 286種 |
| `cheer/` | 応援団チアリーダーカードイラスト 300種 |
| `facilities/` | 球団施設のグレード別イラスト 60種 |
| `themes/` | 球場・衣装・UI テーマアート 16種 |
| `crowd/` | スタジアム観客席の演出画像 |
| `fonts/` | 韓国語 UI 向け Noto Sans KR サブセットフォントおよびライセンス文書 |

</details>

### フォントライセンス

- **Noto Sans KR サブセットフォント**（`fonts/NotoSansKR-Medium-subset.ttf`）— SIL Open Font License 1.1  
  詳細は [`fonts/FONT-LICENSE.txt`](fonts/FONT-LICENSE.txt) を参照してください。
