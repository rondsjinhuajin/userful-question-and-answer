## React Question & Answer Assessment / React 考核问答组件

一个基于 Next.js、React 和 Monorepo 架构构建的现代化「考核问答 / 评测列表」组件与演示应用。

---

## ✨ Features / 功能特性

- **Assessment List / 考核列表**: 支持按「未开始 / 通过 / 未通过 / 已过期」分类展示考核计划
- **Search / 搜索功能**: 通过关键字实时筛选考核计划名称
- **Status-aware Actions / 状态感知操作**: 根据考核状态与培训完成情况决定是否允许进入考试或查看结果
- **Detail Display / 详情展示**: 显示考试时间、考试时长、题目数、满分、及格分、实际用时、得分等信息
- **Material UI Design / MUI 设计体系**: 使用 MUI 组件库构建现代化 UI
- **Error & Loading States / 加载与错误状态**: 统一的加载中、错误提示与空数据展示
- **Monorepo Architecture / Monorepo 架构**: 组件与演示应用解耦，可单独作为 NPM 包使用

---

## 🛠 Tech Stack / 技术栈

- **Framework / 框架**: Next.js 14 (App Router)
- **React**: 18.2
- **UI Library / UI 库**: MUI (@mui/material, @mui/icons-material)
- **Styling / 样式**: Tailwind CSS（在 Web 应用中使用）
- **Language / 语言**: TypeScript 5
- **Package Manager / 包管理器**: pnpm 8+
- **Architecture / 架构**: Monorepo (pnpm workspace)

---

## 🚀 Getting Started / 快速开始

### Prerequisites / 前置要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Installation / 安装

```bash
# 安装所有依赖
pnpm install
```

### Development / 开发

```bash
# 启动开发服务器
pnpm dev
```

开发服务器默认运行在 `http://localhost:3000`。

### Build & Start / 构建与启动

```bash
# 构建生产版本
pnpm build

# 启动生产服务器（需先构建）
pnpm start
```

---

## 📁 Project Structure / 项目结构

```text
userful-question-and-answer/
├── apps/
│   └── web/                      # Next.js 应用（演示站点）
│       ├── app/                  # App Router 路由
│       └── ...                   # 页面与布局
├── packages/
│   └── question-answer/          # 考核问答组件包
│       └── src/
│           ├── AssessmentList.tsx# 考核列表主组件
│           ├── mockData.ts       # Mock 数据
│           └── types.ts          # 类型定义
└── pnpm-workspace.yaml           # pnpm workspace 配置
```

---

## 🎯 Features Implemented / 已实现功能

### Core Features / 核心功能

- **Assessment Tabs / 考核标签页**
  - 按状态切换：未开始、通过、未通过、已过期
  - 不同标签页展示不同的字段与提示信息

- **Search & Filter / 搜索与筛选**
  - 通过输入框按名称模糊匹配筛选考核

- **Status Logic / 状态逻辑**
  - 未开始：校验培训是否完成 (`trainingCompleted`) 与是否开放 (`isOpen`)
  - 已通过：显示考试时间、用时、得分、可预留「查看证书」功能
  - 未通过：显示实际用时、分数等详细信息
  - 已过期：显示考试配置相关信息，并阻止进入考试

- **Actions / 操作回调**
  - `onOpenExam(assessmentId: string)`: 点击可参加的考试时触发
  - `onOpenResult(assessmentId: string)`: 点击已完成考核时触发

### Technical Features / 技术特性

- React 18 + TypeScript 类型约束
- 使用 MUI 组件库搭建 UI
- 独立的组件包 `@question-answer/component`，可在其他项目中复用
- 基于 pnpm workspace 的 Monorepo 管理

---

## 💻 Usage Example / 使用示例

### In Next.js App / 在 Next.js 应用中使用

```tsx
import AssessmentList from '@question-answer/component'

export default function Page() {
  const handleOpenExam = (assessmentId: string) => {
    console.log('Open exam:', assessmentId)
    // 例如：router.push(`/exam/${assessmentId}`)
  }

  const handleOpenResult = (assessmentId: string) => {
    console.log('Open result:', assessmentId)
    // 例如：router.push(`/result/${assessmentId}`)
  }

  return (
    <AssessmentList
      onOpenExam={handleOpenExam}
      onOpenResult={handleOpenResult}
    />
  )
}
```

---

## 🔧 Development / 开发指南

### Available Scripts / 可用脚本

```bash
# 开发
pnpm dev              # 启动开发服务器

# 构建
pnpm build            # 构建生产版本

# 生产
pnpm start            # 启动生产服务器

# 代码检查
pnpm lint             # 运行 ESLint
```

### Code Structure / 代码结构

- **Component / 组件**: 位于 `packages/question-answer/src/`
- **Mock Data / Mock 数据**: 位于 `packages/question-answer/src/mockData.ts`
- **Types / 类型定义**: 位于 `packages/question-answer/src/types.ts`

---

## 📝 Notes / 注意事项

- 当前项目使用 Mock 数据进行演示，实际项目中可替换为真实后端接口
- 组件依赖 MUI，请确保在宿主项目中正确安装并配置 MUI
- 建议在外层应用中统一处理路由跳转（例如进入考试页面、结果页面等）

---

## 🤝 Contributing / 贡献

欢迎 Issue 与 Pull Request。

---

## 📄 License / 许可证

MIT License

