# naworo

这个仓库现在只保留模块包发布：

- `@naworo-js/data-base`
- `@naworo-js/tool`
- `@naworo-js/user`
- `@naworo-js/ui-js`
- `@naworo-js/ui-vue`

规则统一为：

- 安装哪个包，就用哪个包名导入
- 不再提供聚合包

## 安装与导入

```bash
npm install @naworo-js/tool
```

```ts
import tool from "@naworo-js/tool";
import request from "@naworo-js/tool/request";
```

```bash
npm install @naworo-js/data-base
```

```ts
import dataBase from "@naworo-js/data-base";
```

```bash
npm install @naworo-js/user
```

```ts
import user from "@naworo-js/user";
```

```bash
npm install @naworo-js/ui-vue
```

```ts
import uiVue from "@naworo-js/ui-vue";
```

```bash
npm install @naworo-js/ui-js
```

```ts
import uiJs from "@naworo-js/ui-js";
import uiStyle from "@naworo-js/ui-js/uiStyle";
```

## 本地开发

```bash
npm run build
npm run publish:all
```

也可以单独构建：

```bash
npm run build -w @naworo-js/data-base
npm run build -w @naworo-js/tool
npm run build -w @naworo-js/user
npm run build -w @naworo-js/ui-js
npm run build -w @naworo-js/ui-vue
```

## 统一版本

根目录 [package.json](F:\naworo-code\naworo-js\package.json) 的 `version` 是整个 workspace 的统一版本源。

修改后运行：

```bash
npm run sync-version
```
