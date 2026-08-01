# 交接状态 · HANDOFF（n8n-nodes-pulseagent）

> 任何 agent 开始工作前**必读**，结束工作前**必更新**。
> 本文件是当前任务状态的唯一权威来源；历史决策看 docs/adr/，历史变更看 git log。

## 项目速览

- 路径：`~/_projects_by_logic/01-paibao-pulseagent/n8n-nodes-pulseagent`
- 技术栈：Node.js + TypeScript
- 远程：https://github.com/iPythoning/n8n-nodes-pulseagent.git
- 当前分支：`main`
- 最后活动：2026-07-31

## 仓库速览（自动提取，供冷启动）






> 以下内容由 `agents-enrich-handoff.py` 从**本仓库文件**自动提取，只含事实，不含推测。
> 「当前目标 / 下一步」仍需人工填写——脚本无法知道你这轮要做什么。

### 这是什么

[n8n](https://n8n.io/) community node for [PulseAgent](https://pulseagent.io) — an AI-powered digital workforce platform.

（package.json 描述：n8n community node for PulseAgent - AI-powered digital workforce platform）

### 常用命令（来自 package.json / Makefile）

`npm run dev`　`npm run build`　`npm run lint`

### 目录与文件构成

顶层：`AGENTS.md`、`CHANGELOG.md`、`CLAUDE.md`、`GEMINI.md`、`README.md`、`cliff.toml`、`credentials/`、`docs/`、`gulpfile.js`、`nodes/`、`package.json`、`tsconfig.json`

主要文件类型：`.md` × 9、`.ts` × 4、`.json` × 2、`.toml` × 1、`.js` × 1、`.svg` × 1

## 如何验证（基线，动手前先跑一次）

- 类型：`npm exec tsc --noEmit`
- Lint：`npm run lint`
- 构建：`npm run build`

## 当前目标

> ⚠️ **待人工确认**：下次接手的 agent 请与用户确认本轮目标与验收标准后填写，不要凭猜测动手。

## 已完成（最近 10 次提交 · 自动生成于 2026-08-01）

- `2c1eb05` chore: add git-cliff changelog generation（2026-07-31）
- `b6c8b7d` feat: n8n community node for PulseAgent — agents, CRM, trial（2026-04-14）

## 进行中 / 未提交改动（自动生成于 2026-08-01）

- 无未提交改动（工作区干净）

## 已知坑 / 注意事项

（待补充：踩过的坑写这里，比写在对话里有用一万倍）

## 下一步

（待补充）

## 最近交接记录

| 日期 | 操作者 | 摘要 |
|---|---|---|
| 2026-08-01 | agents-handoff.sh | 初始化交接状态（含真实 git 基线）|
