# Push to GitHub

Your code is committed locally. Follow these steps to push to a new GitHub repository:

## 1. Create a new repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Enter a repository name (e.g. `urban-green-corridor`)
3. Choose **Public**
4. **Do NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **Create repository**

## 2. Add remote and push

Copy the repo URL from GitHub (e.g. `https://github.com/YOUR_USERNAME/urban-green-corridor.git`), then run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/urban-green-corridor.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username and `urban-green-corridor` with your repo name.
