---
name: "AI 小织"
description: "简洁科技、清晰高效的浅色运营工作台；当前实现的自动提取快照"
colors:
  "bg-base": "#FFFFFF"
  "bg-surface": "#FFFFFF"
  "bg-sunken": "#F7F7F7"
  "bg-sidebar": "#FBFAF9"
  "text-primary": "#1E1E1D"
  "text-secondary": "#525251"
  "text-tertiary": "#646464"
  "text-disabled": "#737372"
  "text-inverse": "#FFFFFF"
  "accent": "#1E1E1D"
  "accent-hover": "#383837"
  "accent-subtle": "#EEEDEC"
  "border-default": "#DAD9D8"
  "border-subtle": "#F1F0EF"
  "border-strong": "#737372"
  "navy": "#3F3F3E"
  "charcoal": "#1E1E1D"
  "success": "#15805B"
  "warning": "#A7650A"
  "error": "#C13F45"
  "info": "#626260"
  "success-subtle": "#E8F5EF"
  "warning-subtle": "#FFF4DF"
  "error-subtle": "#FCEEF0"
  "info-subtle": "#F2F2F2"
  "error-hover": "#A32D35"
  "chart-muted": "#8C8C8C"
  "overlay": "rgb(30 30 29 / 28%)"
  "focus-ring": "rgb(30 30 29 / 16%)"
  "surface-hover": "#F7F7F7"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-.025em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif"
    fontSize: "28px"
    fontWeight: 600
    letterSpacing: "-.025em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif"
    fontSize: "18px"
    fontWeight: 600
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif"
    fontSize: "14px"
    fontWeight: 500
rounded:
  "sm": "6px"
  "md": "10px"
  "lg": "12px"
  "xl": "16px"
  "full": "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
  "24": "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.text-inverse}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-ghost:
    textColor: "{colors.text-tertiary}"
    rounded: "{rounded.md}"
    size: "36px"
  input-composer:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "20px"
  nav-item:
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
    padding: "8px 8px"
    height: "40px"
  nav-item-active:
    backgroundColor: "{colors.accent-subtle}"
    textColor: "{colors.accent-hover}"
  chip-skill:
    backgroundColor: "{colors.accent-subtle}"
    textColor: "{colors.accent-hover}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
  card-template:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "20px"
  filter-trigger:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
    padding: "8px 32px 8px 12px"
    height: "36px"
---

# Design System: AI 小织

## Overview

**Creative North Star: "清晰的运营工作台"**

本文件是当前实现的自动提取快照与 DESIGN.md 工具兼容索引，不是独立视觉规范。设计与开发规则始终以 [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) 为唯一入口；实际共享变量及样式由 [shared.css](shared.css) 承载，导航由 [sidebar.js](sidebar.js) 承载。变更先更新这些入口，再刷新本快照；发生差异时不得以本文件反向覆盖规范。前置令牌仅是该次提取的机器可读记录。

用户已确认“简洁科技感，加一些动效”和“浅色：白色＋暖白＋炭黑强调”。白色工作面承接运营信息，浅灰区分导航与内容，炭黑提示操作与选择。界面使用统一无衬线字体和轻边框；动效解释内容更新与模板带入，业务文案与演示流程保持原样。

**Key Characteristics:**
- 浅色工作面与浅灰导航形成稳定层级。
- 炭黑集中表达主操作、链接、焦点与选中态。
- 统一无衬线文字、克制圆角、静态面板轻边框。
- 共享导航连续，状态变化提供短暂反馈并尊重减少动态效果。

## Colors

色彩名称按共享语义角色保留，数值及原始 CSS 颜色格式见前置令牌；不另造营销色名或辅助品牌色。源码未定义八阶色带，侧车不合成新的色值。

### Primary

- **炭黑（accent）**：主要操作、品牌标识、链接、图表主序列、光标与键盘焦点。
- **深灰（accent-hover）**：主操作悬停与浅灰背景上的强调文字。
- **浅灰（accent-subtle）**：选中导航、技能引用及模板带入反馈。

### Neutral

- **白色（bg-base）**：页面底层；**白色（bg-surface）**：工作面与浮层。
- **内嵌浅灰（bg-sunken）**：内嵌区与禁用底色；**导航暖白（bg-sidebar）**：共享侧栏。
- **炭黑（text-primary）**：标题和正文；secondary、tertiary 依次用于说明和辅助文字；disabled 用于禁用内容；inverse 用于主按钮。
- **浅灰边线（border-default、border-subtle、border-strong）**：区分交互边框、容器分隔和强边界。
- **success / warning / error / info** 及各自 subtle 背景是业务语义色；不是额外品牌强调色。chart-muted 用于次级数据，overlay 用于遮罩，focus-ring 用于焦点反馈。
- charcoal 是 accent 的旧兼容别名，border-strong 与 text-disabled 当前共值；前置令牌解析其实际值，不建立新的色彩身份。

**The Shared Palette Rule.** 色彩规则只在 DESIGN_SYSTEM.md 与 shared.css 维护；本文件仅记录当前提取结果。

## Typography

**Display Font / Body Font:** 统一本机无衬线字体栈，详见前置 typography；无需外部字体请求。

**Label/Mono Font:** 标签同用无衬线；代码与标识符按需使用 shared.css 的 font-mono。旧 font-serif 别名已经指向 font-sans。

### Hierarchy

- **Display**：首页问候，使用前置 display；窄屏转为 text-2xl。
- **Headline**：页面主标题，使用前置 headline；并非强制所有业务页标题已有相同字号。
- **Title**：首页模板区标题；卡片标题使用较小的 text-sm 与 semibold。
- **Body**：正文基准；欢迎输入框沿用 leading-relaxed，通用正文继承 leading-normal。
- **Label**：导航和操作文字；辅助计数、说明使用 text-xs。

数字表格与统计值使用 tabular-nums。标题采用共享 title-tracking 并启用平衡换行。当前未定义统一正文最大字符宽度，不把建议行长写成现有约束。

## Layout

运营中心、技能库、定时任务的列表页顶部共用技能库标题区与分段标签：标题28px、600字重，上方及左右留白32px，标签行上方24px；移动端左右16px。主操作位于标签行右侧，窄屏允许换行。普通信息提示与分类图表统一中性灰，黄色仅保留于具有警告含义的紧凑状态标识。规范见 DESIGN_SYSTEM.md 第15节。

共享侧栏展开（256px）、收起（64px）；首页与设置共享顶栏当前实现为（64px），内容基准内边距（32px），内容最大宽度令牌为（1200px）。这些是源码快照，具体页面可有既有业务布局；不能据此推断每页都已采用同一栅格。

首页欢迎区域最大宽度（960px），左右内容留白来自共享间距。模板区桌面三列、到（900px）两列、到（680px）单列。窄屏共享导航默认收起，展开覆盖正文；页面内边距收紧至（16px）。设置页宽表格与个人页热力图独立横向滚动。间距以共享 space 系列为准，前置 spacing 保留其原始键名。

## Elevation & Depth

静态工作面以浅灰底色、白色容器和细边框建立层级；当前卡片不使用悬停抬升。冷色阴影用于浮层与抽屉；通用对话输入条保留小阴影，首页欢迎输入框静止时无阴影。焦点环属于状态反馈，不作为装饰性深度。

### Shadow Vocabulary

阴影精确值记录在侧车 extensions.shadows；xs / sm 用于轻量深度，md 用于浮层，lg 用于较大覆盖面，xl 是 lg 的兼容别名。

**The Stable Surface Rule.** 静态卡片通过边框反馈悬停，保持原位置；仅变化内容和抽屉按已有关系过渡。

## Shapes

小标签使用 sm；操作与导航使用 md；卡片使用 lg；对话输入与弹层使用 xl；头像与圆形控件使用 full。精确圆角见前置 rounded。筛选组件存在业务专用 trigger-radius 与 popover-radius，须复用共享变量，不能把所有筛选器改成同一种尺寸。

## Components

### Buttons

侧栏“新建对话”是前置 button-primary 的提取来源：炭黑底白字、md 圆角、明确文字与图标。悬停加炭黑；键盘焦点使用炭黑轮廓。图标轻操作使用 button-ghost，发送按钮使用同样尺寸与炭黑强调。不同业务按钮的既有尺寸不因本快照被强制替换。

### Chips

引用技能使用浅灰底、炭黑文字与 sm 圆角；业务状态标签使用配对语义色。标签表达引用、状态或筛选结果，不能仅靠颜色辨识业务含义。

### Cards / Containers

模板与业务面板以白底、轻边框与 lg 圆角为主；模板卡使用前置 card-template 的 padding。悬停边框加深，无位移、无阴影。图标只在模板自身的既有反馈中作短距离移动，减少动态效果时取消。

### Inputs / Fields

欢迎输入框为白底、边框与 xl 圆角的大面积编辑工作面；聚焦时深灰边线与浅灰焦点环。占位文字复用 text-tertiary，光标复用 accent。模板带入时短暂浅灰背景反馈，并显示“模板已带入，可编辑后发送”。

自定义筛选触发器和选项层复用共享实现；设置页原生 select 仅作为隐藏状态载体。点击外部、Esc 与切换触发器关闭浮层；键盘方向键移动选项。共享 ui-select 的高度见前置 filter-trigger，业务筛选仍可使用独立 filter-trigger-height 令牌。

### Navigation

侧栏由 sidebar.js 唯一生成，白灰工作面之间保持统一边界；普通、悬停和当前页状态由共享样式定义。当前页炭黑文字与浅灰底同时表达状态，保留真实 href 与 aria-current。窄屏图标栏和覆盖展开交互沿用共享行为。

### Motion and Browser Feedback

即时颜色过渡使用 fast，切换内容使用 normal，抽屉与模板带入使用 slow；精确时长与曲线记录在侧车。减少动态效果时取消非必要动画。文本选择、光标、滚动条、焦点轮廓、链接下划线间距与表格数字已在共享样式中统一处理。

## Do's and Don'ts

### Do:
- Do 从 DESIGN_SYSTEM.md 进入规范，复用 shared.css 与 sidebar.js；变更后同步刷新本快照。
- Do 使用共享炭黑表达主操作与选中态，语义色只表达相应状态。
- Do 对宽表格与热力图保留局部滚动，窄屏使用共享收起导航。
- Do 保留键盘焦点、可读占位文字、明确操作文案和减少动态效果。

### Don't:
- Don't 复制侧边栏或建立页面专属配色、字体与组件语言。
- Don't 将本快照视为第二套设计权威，或将兼容别名理解为新的颜色。
- Don't 为静态卡片叠加阴影、悬停位移或循环装饰动画。
- Don't 公开原生筛选下拉外观，或引入外部字体与动效依赖。
