# 小织产品上下文

<!-- impeccable:product-schema 1 -->

## Platform
web

## Product Purpose
小织通过对话、技能、运营预警和定时任务，支持电商经营数据的分析与跟进。现有页面为本地 HTML 原型，演示数据和模拟执行不代表生产服务。

## Users
现有页面面向电商运营人员；设置页包含平台运营管理员的租户及用户积分管理。

## Capabilities and Constraints
- 保留现有功能、文案、Feature ID、演示流程和业务默认筛选条件。
- 静态 HTML、CSS、JavaScript；无需引入框架或动效依赖。
- 产品页面共用 shared.css 和 sidebar.js；DESIGN_SYSTEM.md 是设计与开发规范的唯一入口。
- 本轮为全局视觉改版，包含首页、技能库、运营中心、定时任务、个人页及设置页。历史备份不改动。
- 本地开发与预览，不推送或发布。

## Brand Commitments
2026-11-17 用户要求“简洁科技感，加一些动效”，并选择“浅色：白色＋冷灰＋蓝色强调”。替换原暖色和衬线风格；名称“AI 小织”和业务内容保留。

## Evidence on Hand
index.html、skills.html、alert-operations-center/运营中心.html、requirements/scheduled-tasks/prototype.html、profile.html、points-admin.html，以及 requirements/conversation-demos 内的演示场景。

## Accessibility & Inclusion
保留键盘操作和清晰的焦点状态；非必要动效尊重 prefers-reduced-motion。
