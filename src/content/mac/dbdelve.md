---
title: "DBDelve: native GPUI database client"
publishedDate: 2026-12-29
logo: "/images/mac/dbdelve-logo.png"
uiImage: "/images/mac/dbdelve-ui.png"
description: "GPL-3.0 database client (3,037 GitHub stars) in Rust and GPUI with no Electron and no JVM. It browses Postgres, MySQL, SQLite, MongoDB, Redis, and 9 more engines, and idles at 133 MB against DBeaver's 606 MB."
keyFeatures: [
  "Postgres, MySQL, MariaDB, SQLite, Turso, DuckDB, SQL Server, Oracle, MongoDB, Redis, ClickHouse, Snowflake, and Databricks in one window",
  "1.1 second launch and 133 MB idle memory in the project's DBeaver comparison",
  "Million-row scrolling with server-side sort and client-side sort modes",
  "Connection import from DBeaver and TablePlus, passwords and SSH settings included",
  "CSV, Excel, JSON, and Parquet files open in DuckDB as editable in-memory queries",
  "Schema diagrams exportable as SVG, PNG, or Mermaid"
]
category: "Development"
pricing: "Free"
alternativeTo: "DBeaver"
checkItUrl: "https://dbdelve.github.io/"
---

[DBDelve](https://dbdelve.github.io/) (3,037 GitHub stars, GPL-3.0) is a database client in Rust and GPUI. No Electron. No JVM. It opens Postgres, MySQL, MariaDB, SQLite, Turso, DuckDB, SQL Server, Oracle, MongoDB, Redis, ClickHouse, Snowflake, and Databricks in one window. Redis covers Valkey, KeyDB, and Dragonfly connections too.

## How does DBDelve compare to DBeaver?

The project benchmarked DBDelve 0.3.6 against DBeaver 25.3.1 on the same Postgres table. The test ran the median of 5 runs on an M1 Pro with 32 GB of RAM (11 October 2026). DBDelve launched in 1.1 seconds. DBeaver took 5.2 seconds. Idle memory was 133 MB against 606 MB. A 1,000-row query took 0.21 seconds against 1.96 seconds.

## Query and scroll large tables without the spinner

The grid sorts on the server or in the client. You switch modes per result set. A million-row pull with the row limit off holds 4.9 GB in DBDelve. DBeaver held 17 GB for the same pull in that benchmark. The row panel reads long values in full with highlighted JSON. You edit long values in the panel instead of a cramped cell. The status bar shows rows stopped at the limit, query time, and result size after each run.

## Bring your connections and your files

Import pulls existing connections from DBeaver or TablePlus on macOS. Passwords and SSH settings come along. Drop a CSV, Excel, Parquet, or JSON file on the window and DuckDB opens it in memory. The file becomes a query you can change. Row import accepts CSV, TSV, or JSON with every row checked before insert. Remote SQLite and Turso connect over SSH. A schema diagram exports as SVG, PNG, or Mermaid for Postgres, MySQL, MariaDB, SQL Server, SQLite, Turso, DuckDB, Snowflake, and Oracle.

Split-screen grids run several SQLite queries at once. Cloud SQL shows up as a connection choice for Postgres, MySQL, and SQL Server. MongoDB accepts AWS IAM login with no stored credentials. A password command on a profile can print a short-lived token. DBDelve caches that token in memory for a set number of seconds. Blank output means no cache.

## What it costs and where it falls short

DBDelve is free under GPL-3.0 on [GitHub](https://github.com/ShayanAbbas1/dbdelve). Install the macOS build (Apple silicon, macOS 12 or later) with Homebrew:

```sh
brew install --cask ShayanAbbas1/dbdelve/dbdelve
```

The cask needs Homebrew 6.0.13 or later. The app is not notarized. The cask clears the quarantine flag macOS would otherwise refuse it over. A shell installer and Linux and Windows builds cover other machines. Nix users get a flake. Nightly builds land daily, so production pins should use a tagged release. The diagnostic log stays on your machine. Help then Copy Diagnostics builds a paste for bug reports.

## Who should install DBDelve

Install DBDelve if DBeaver's JVM startup and memory appetite slow down your day. It fits developers who bounce between Postgres in Docker, a local SQLite file, and a Redis instance. The GPUI grid keeps those switches instant.
