# naworo

这个仓库现在只保留模块包发布：

- `@naworo/data-base`
- `@naworo/tool`
- `@naworo/user`

规则统一为：

- 安装哪个包，就用哪个包名导入
- 不再提供聚合包

## 安装与导入

```bash
npm install @naworo/tool
```

```ts
import tool from "@naworo/tool";
import request from "@naworo/tool/request";
```

```bash
npm install @naworo/data-base
```

```ts
import dataBase from "@naworo/data-base";
```

```bash
npm install @naworo/user
```

```ts
import user from "@naworo/user";
```

## 本地开发

```bash
npm run build
npm run publish:all
```

也可以单独构建：

```bash
npm run build -w @naworo/data-base
npm run build -w @naworo/tool
npm run build -w @naworo/user
```

## 统一版本

根目录 [package.json](F:\naworo-code\naworo-js\package.json) 的 `version` 是整个 workspace 的统一版本源。

修改后运行：

```bash
npm run sync-version
```
