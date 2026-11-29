<div align="center">

<img src="public/crown.svg" alt="Crown logo" width="120" />

# Crown

### Five products by one developer, from a C++ database to Android apps

**Built by Prince Maurya**

[Crown DB](https://crown-db.vercel.app/) · [Crown Sync](https://crown-sync-beryl.vercel.app/) · [Crown Kit](https://crown-kit.vercel.app/) · [Crown Board](https://board0.vercel.app/) · [Portfolio](https://prince-maurya-10.vercel.app/)

</div>

---

## The Crown family

| Product | What it is | Platform | Link |
|---|---|---|---|
| **Crown DB** | A file-based database written in C++17 | Desktop CLI and C++ library | [Visit](https://crown-db.vercel.app/) |
| **Crown Sync** | Phone calls and notifications on your laptop | Android and web | [Visit](https://crown-sync-beryl.vercel.app/) |
| **Crown Nutritions** | Routines, macros and AI food estimates | Android | App |
| **Crown Kit** | A command-line tool that scaffolds Web3 apps | npm CLI | [Visit](https://crown-kit.vercel.app/) |
| **Crown Board** | An infinite canvas for system design | Web | [Visit](https://board0.vercel.app/) |

---

## Crown DB

> A small database engine you can ship with your application

Crown DB stores data on disk in a simple folder layout. It comes with an interactive terminal, `crownDB.exe`, and a C++ wrapper library.

**Highlights**

- **Login-protected terminal** for registering, signing in and running queries
- **C++ wrapper library** through the public header `Crowndb.h`
- **Plain storage:** each database is a folder and each table is a binary `.tbl` file
- **SQL subset** for databases, tables, inserts, selects and aggregates

```sql
REGISTER admin admin;
LOGIN admin admin;
CREATE DATABASE demo;
USE demo;
CREATE TABLE users (name VARCHAR(50), role VARCHAR(50));
INSERT INTO users VALUES ('Prince Maurya', 'Developer');
SELECT * FROM users;
```

> Crown DB supports a subset of SQL. It is not MySQL compatible.

**Links:** [Website](https://crown-db.vercel.app/) · [Documentation](https://crown-db.vercel.app/docs/overview)

---

## Crown Sync

> Your phone rings, your laptop tells you

Crown Sync is a personal notification bridge. Sign in with the same account on your Android phone and laptop, and calls and notifications from the phone show up on the laptop.

```mermaid
flowchart LR
    A[Android phone] --> B[Firebase Cloud Messaging]
    B --> C[Your laptop]
```

**Highlights**

- Incoming call alerts on your laptop
- Android notifications on your laptop
- One account on both devices
- Email or Google sign-in

**Built with:** Android app, web app and Firebase Cloud Messaging

**Link:** [Open Crown Sync](https://crown-sync-beryl.vercel.app/)

---

## Crown Nutritions

> Stay on top of your routine and your food

Crown Nutritions is an Android app for daily routines and nutrition.

**Highlights**

- **Routine tracking** to keep your day in one place
- **Macro tracking** to follow what you eat
- **AI food prediction** for calories, protein, carbs and more
- **Routine reminders** so you don't miss one

**Platform:** Android

---

## Crown Kit

> Start a Web3 app from your terminal

Crown Kit is an open-source command-line tool that creates Web3 apps with smart contracts, a React frontend, tests and deployment scripts for EVM chains. It is MIT licensed and needs no sign-up.

```bash
npx crownkit-cli create my-app
```

### Templates

| Template | Level | What you get |
|---|---|---|
| Basic dApp | Beginner | Simple state reader and writer with a React UI |
| ERC-20 Token | Intermediate | Mintable and burnable custom ERC-20 token |
| Escrow Contract | Intermediate | Buyer and seller with arbiter resolution |
| NFT Marketplace | Advanced | ERC-721 collection with listing and trading |
| DAO Governance | Advanced | On-chain proposals, voting and execution |

### Commands

| Command | What it does |
|---|---|
| `create` | Scaffold a new dApp from a template |
| `compile` | Compile Solidity smart contracts |
| `test` | Run Hardhat unit tests |
| `deploy` | Compile and deploy to any EVM chain |
| `wallet` | Generate and inject a burner wallet |
| `add` | Add features such as auth or NFT |
| `doctor` | Check your environment and RPC health |
| `clean` | Clear build files and cache |

**Supported chains:** Ethereum, Polygon, Arbitrum, Optimism, Avalanche, BNB Chain, Base and Monad

**Built with:** Hardhat, Ethers.js, Viem, Wagmi, React, TypeScript and Tailwind CSS

**Link:** [Crown Kit website](https://crown-kit.vercel.app/)

---

## Crown Board

> One canvas for your whole system design

Crown Board is an infinite, multi-page canvas where diagrams, code and tables sit side by side.

**Highlights**

- Architecture blueprints and database schemas
- Ready-made **UML**, **ER** and **DSA** kits
- Live code cards beside the diagrams they explain
- Spreadsheet-style tables with formulas
- Private and cloud synced

**Link:** [Open Crown Board](https://board0.vercel.app/)

---

## About the developer

**Prince Maurya** is a Computer Engineering student with a 9.74 CGPA.

> I build infrastructure, not just apps

| GitHub contributions | Repositories | LeetCode |
|:---:|:---:|:---:|
| **859+** | **70+** | **400+** |

**Awards**

- 1st place, NeoFuture Hackathon
- 1st place, Edith AI Agent Hackathon
- 1st runner-up, Spectrum FinTech

---

<div align="center">

<img src="public/crown.svg" alt="" width="48" />

**[Portfolio](https://prince-maurya-10.vercel.app/)** · **[All my projects](https://all-10.vercel.app/)** · **[GitHub](https://github.com/Prince200510)**

Crown, by Prince Maurya

</div>
