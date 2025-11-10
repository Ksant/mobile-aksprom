# GitHub Actions для вашего проекта

Этот шаблон включает готовый CI workflow, но он отключен для самого шаблона.

## Как активировать CI в вашем проекте:

1. Переименуйте файл:
```bash
mv .github/workflows/ci.yml.example .github/workflows/ci.yml
```

2. Убедитесь, что зависимости установлены:
```bash
npm install
```

3. Закоммитьте изменения:
```bash
git add .github/workflows/ci.yml
git commit -m "Enable CI workflow"
git push
```

## Что проверяет CI:

- ✅ TypeScript type checking (`npm run type-check`)
- ✅ ESLint linting (`npm run lint`)
- ✅ Unit tests (`npm test`)
- ✅ Production build (`npm run build`)

CI запускается при push и pull request в ветки `main`/`master`.