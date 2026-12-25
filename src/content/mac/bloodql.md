---
title: "BloodQL: database GUI that opens in 73 ms with MCP agent approvals"
publishedDate: 2026-12-25
logo: "/images/mac/bloodql-logo.png"
uiImage: "/images/mac/bloodql-ui.png"
description: "Database GUI written in Blood for PostgreSQL, MySQL, SQLite, and ClickHouse on macOS Apple Silicon and Linux. Its slowest open measured 73 ms at 104 MB of memory, and its MCP server asks your approval before an agent changes a row."
keyFeatures: [
  "Slowest open at 73 ms and 104 MB memory in the project race against three rivals",
  "Scrolls a million rows with no dropped frames, 640 table diagram opens in 62 ms",
  "MCP server with 49 tools shows SQL and row counts before agent edits land",
  "Slow query panel tries a missing index live, then undoes it",
  "Paranoid mode masks emails and phones, types to confirm, locks after 5 minutes",
  "Schema compare writes the SQL to match, with data loss warnings first"
]
category: "Development"
pricing: "Free"
alternativeTo: "Beekeeper Studio"
checkItUrl: "https://bloodql.com"
---

[BloodQL](https://bloodql.com) (29 GitHub stars, MIT) is a database GUI written in Blood for PostgreSQL, MySQL, SQLite, and ClickHouse. The project measured its slowest open at 73 ms where Beekeeper Studio fastest open measured 1,909 ms. One curl line installs it on macOS Apple Silicon or Linux x86-64.

## How does BloodQL compare to Beekeeper Studio and DBeaver?

Beekeeper Studio opens in 1,909 ms at its fastest in the BloodQL race. DbGate takes 3,735 ms and DBeaver takes 4,364 ms on the same course. BloodQL slowest open lands at 73 ms, with memory at 104 MB against 615 MB and up for the rivals. The repo publishes its measurement method in docs/SPEED.md.

## Work a table without waiting on the GUI

- **Fling a million rows.** Scroll from the first row to the last in one pull with no dropped frames in the project recording. A 640 table schema diagram opens in 62 ms, the slowest of 11 clicks. Zoom out to the whole company, then dive into orders and watch its links light up.
- **Edit like a spreadsheet, save like SQL.** Spreadsheet editing shows every change and its SQL before you save. Vim keys work in the editor and the table, with your own .vimrc. Encrypted columns read through any SQL function, with keys held in your keyring.
- **Reach remote databases over SSH settings you own.** SSH and jump hosts come from your OpenSSH settings. A SQLite file on another computer needs Python 3 on that side, and 50,000 rows moved in 0.8 seconds over an 80 ms line in the project test.
- **Bring old connections and files along.** BloodQL imports connections from DBeaver, DataGrip, DBX, pgAdmin, and TablePlus. Copy any table into any other database in one press. Parquet, Excel, CSV, and JSON move in and out.

## Let an agent write the query, keep the brakes

The app ships an MCP server with 49 tools. Claude Code, Codex, Cursor, and VS Code read your schema, write the query, and build the board through it. Before an agent changes a row, BloodQL shows the SQL, states how many rows change, and offers Deny and Allow once.

Ask it why a query runs slow and the panel answers in plain words. On PostgreSQL, press Try it to build the missing index, measure the gain, and undo the index right after. Production connections stay off limits for that test. One project example reads all 222,527 rows of orders to keep 863 before the fix.

Paranoid mode covers the scary database. Emails and phone numbers stay hidden behind dots. A row change takes the connection name typed back. Walk away for five minutes and the app locks itself.

Dashboards start as code blocks with a title and a sql line:

```sql
number "Revenue" {
  format usd
  sql select date(created_at), sum(total) from orders group by 1 order by 1
}
```

Boxes, shapes, text, and colours take data the same way, so an agent can draw any board you describe. Your own model can sit in a side panel, and it sees nothing until you pick one.

## Compare schemas, then pick a theme

Put two schemas side by side and BloodQL writes the SQL that makes them match. It warns you first when a change would lose data. Forty one built in themes ship in the app, and you can import themes from Ghostty, kitty, iTerm2, Vim, or Neovim.

Install it with one line:

```bash
curl -fsSL https://bloodql.com/install.sh | sh
```

The installer handles the macOS first launch block for you. Manual downloads stay unsigned, so System Settings asks for an Open Anyway click once.

## What it costs and where it falls short

BloodQL is free and open source under MIT at [github.com/UrosNikolic/bloodql](https://github.com/UrosNikolic/bloodql). Every feature ships free for your whole team. The repo opened on December 23, 2026 at 29 stars, and the Blood language underneath it stays young. Speed numbers come from the project race, so rerun your own tables before you credit the 73 ms.

## Who should install BloodQL

Install BloodQL if you query PostgreSQL on an Apple Silicon Mac all day, scroll big tables daily, and want an agent that drafts the SQL while you keep the Deny button.
