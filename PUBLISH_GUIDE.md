和# 发布到 GitHub 指南

## 前提条件

1. 已有 GitHub 账号
2. 已安装 Git 并配置好用户信息
3. 本地项目已初始化并完成首次提交

## 步骤

### 1. 在 GitHub 上创建新仓库

1. 访问 https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `mongodb36-mcp-server`
   - **Description**: `A Model Context Protocol (MCP) server for MongoDB 3.6+, enabling AI assistants to interact with MongoDB databases`
   - **Visibility**: Public (开源项目)
   - ⚠️ **不要**勾选 "Initialize this repository with":
     - [ ] Add a README file
     - [ ] Add .gitignore
     - [ ] Choose a license
   
   （因为我们已经在本地创建了这些文件）

3. 点击 "Create repository"

### 2. 关联远程仓库

在本地项目目录执行：

```bash
cd /Users/linqihai/Code/github-learn/mongodb36-mcp-server

# 添加远程仓库（替换 yourusername 为你的 GitHub 用户名）
git remote add origin https://github.com/yourusername/mongodb36-mcp-server.git

# 验证远程仓库
git remote -v
```

### 3. 推送代码到 GitHub

```bash
# 推送到 main 分支
git push -u origin main
```

如果遇到认证问题，可能需要：
- 使用 SSH 密钥认证
- 或使用 Personal Access Token (PAT)

### 4. 更新 package.json 中的仓库链接

推送成功后，更新 `package.json` 中的仓库地址：

```json
{
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/mongodb36-mcp-server.git"
  },
  "bugs": {
    "url": "https://github.com/yourusername/mongodb36-mcp-server/issues"
  },
  "homepage": "https://github.com/yourusername/mongodb36-mcp-server#readme"
}
```

然后提交并推送：

```bash
git add package.json
git commit -m "docs: update repository URLs in package.json"
git push
```

### 5. 更新 README.md 中的链接

更新 README.md 中所有出现 `yourusername` 的地方为你的实际 GitHub 用户名。

### 6. 创建 GitHub Release

1. 访问 `https://github.com/yourusername/mongodb36-mcp-server/releases`
2. 点击 "Create a new release"
3. 填写发布信息：
   - **Tag version**: `v1.0.0`
   - **Release title**: `v1.0.0 - Initial Release`
   - **Description**: 复制 CHANGELOG.md 中的内容
4. 点击 "Publish release"

### 7. 添加 Topics 标签

在 GitHub 仓库页面：
1. 点击右侧的 "⚙️" (Settings) 齿轮图标（在 About 部分）
2. 添加以下 topics：
   - `mcp`
   - `model-context-protocol`
   - `mongodb`
   - `mongodb-3.6`
   - `ai`
   - `llm`
   - `database`
   - `nodejs`

### 8. （可选）发布到 npm

如果想让其他人通过 `npm install` 安装：

```bash
# 登录 npm（首次需要注册账号）
npm login

# 发布包
npm publish

# 如果包名已被占用，可以使用 scoped package
# 修改 package.json 中的 name 为 "@yourusername/mongodb36-mcp-server"
# 然后执行：
npm publish --access public
```

### 9. 添加 README Badges（可选）

在仓库创建后，可以添加更多徽章到 README.md：

```markdown
[![npm version](https://badge.fury.io/js/mongodb36-mcp-server.svg)](https://www.npmjs.com/package/mongodb36-mcp-server)
[![GitHub stars](https://img.shields.io/github/stars/yourusername/mongodb36-mcp-server.svg?style=social)](https://github.com/yourusername/mongodb36-mcp-server)
```

## 快速命令汇总

```bash
# 1. 创建 GitHub 仓库后，在本地执行：
cd /Users/linqihai/Code/github-learn/mongodb36-mcp-server
git remote add origin https://github.com/yourusername/mongodb36-mcp-server.git
git push -u origin main

# 2. 验证推送成功
git log --oneline
git remote -v

# 3. 查看项目结构
tree -L 1 -a
```

## 推送成功后的验证

访问 `https://github.com/yourusername/mongodb36-mcp-server` 确认：

- ✅ README.md 显示正确
- ✅ 所有文件都已上传
- ✅ MIT License 显示在仓库信息中
- ✅ 项目描述正确显示

## 后续维护

### 提交新代码

```bash
git add .
git commit -m "feat: add new feature"
git push
```

### 创建新版本

```bash
# 更新版本号
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0

# 推送包含 tag
git push --follow-tags

# 在 GitHub 上创建对应的 Release
```

## 故障排除

### 推送被拒绝

如果看到 "failed to push some refs"：

```bash
# 先拉取远程更改
git pull origin main --rebase

# 然后再推送
git push origin main
```

### 认证失败

如果使用 HTTPS 推送失败，考虑：

1. **使用 Personal Access Token**:
   - 访问 GitHub Settings → Developer settings → Personal access tokens
   - 生成新 token（需要 repo 权限）
   - 使用 token 作为密码

2. **或使用 SSH**:
   ```bash
   # 生成 SSH 密钥
   ssh-keygen -t ed25519 -C "your_email@example.com"
   
   # 添加到 GitHub
   # Settings → SSH and GPG keys → New SSH key
   
   # 更改远程 URL
   git remote set-url origin git@github.com:yourusername/mongodb36-mcp-server.git
   ```

## 完成！

现在你的项目已经成功发布到 GitHub，其他开发者可以：
- 克隆和使用你的项目
- 提交 Issues
- 创建 Pull Requests
- Star 你的项目

祝开源愉快！🎉
