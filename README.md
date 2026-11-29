# 曾辰玉个人作品集

React + Vite 产品设计作品集，包含个人简介、四个项目案例、图片放大与三维模型交互。

仓库：`https://github.com/zhengcengyu1888-hash/Graduation-Project`

## 启动

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。生产构建使用 `npm run build`，构建结果位于 `dist/`。

## 修改内容

- `src/main.jsx`：首页、作品目录、页面顺序和项目入口。
- `src/AboutProfile.jsx`：个人简介、教育经历与获奖信息。
- `src/case-study/`：四个项目详情与图库数据。
- `src/klein-editorial.css`：作品集杂志风格排版。
- `public/assets/`：图片、个人照片、视频和包装文件。
- `public/models/`：由 Git LFS 管理的 GLB 三维模型。

项目中的 AIGC 概念图、包装设计稿和实物实拍分别标注。猪猪同学项目包含已完成的 3D 打印实物与去背景 PNG。

## Linux 服务器构建

服务器需要安装 Git、Git LFS，以及满足当前 Vite 版本要求的 Node.js 和 npm。私有仓库须先配置只读仓库访问权限。

首次拉取并构建：

```sh
git clone https://github.com/zhengcengyu1888-hash/Graduation-Project.git
cd Graduation-Project
git lfs install --local
git lfs pull
npm ci
npm run build
```

使用 Nginx 等静态 Web 服务器提供 `dist/` 中的文件。`npm run dev` 仅用于本地开发。

后续更新：

```sh
git pull --ff-only
git lfs pull
npm ci
npm run build
```

`.gitignore` 已排除依赖、构建输出、日志和本地环境文件。服务器密码、私钥和令牌不应写入仓库。

GitHub 上传与 Linux 服务器部署是两个步骤；完成仓库推送不代表网站已经在服务器上线。
