# naworo-js

中文 | [English](#english)

`naworo-js` 是一个面向 Naworo 项目的轻量级 JavaScript/TypeScript 工具库，默认导出一组常用能力模块，适合在浏览器、H5 和部分 `uni-app` 场景中复用。

当前内置模块包括：

- `math`：数学计算与表达式求值
- `date`：日期格式化、解析、年龄计算
- `event`：事件订阅、一次性监听、触发与清理
- `i18n`：字典管理与多语言读取
- `storage`：本地存储、过期控制、前缀检索、锁机制
- `util`：UUID、判空、单位转换、深拷贝、剪贴板等工具
- `request`：请求发送与文件上传封装

## 安装

```bash
npm install naworo-js
```

## 快速开始

```ts
import naworo from "naworo-js";

const sum = naworo.math.add(2, 3);
const formatted = naworo.date.toCommonFormat(new Date());

naworo.event.on("ready", payload => {
  console.log("ready:", payload);
});

naworo.event.emit("ready", { ok: true });

naworo.storage.set("token", "demo-token", 60_000);
const token = naworo.storage.get("token");

console.log({ sum, formatted, token });
```

## 模块说明

### `math`

适合处理简单数值计算和批量运算。

常用方法：

- `add(arg1, arg2)`
- `subtract(arg1, arg2)`
- `multiply(arg1, arg2)`
- `divide(arg1, arg2)`
- `addBatch(...args)`
- `subtractBatch(...args)`
- `multiplyBatch(...args)`
- `divideBatch(...args)`
- `calculate(expression)`

示例：

```ts
import naworo from "naworo-js";

const total = naworo.math.addBatch(1, 2, 3, 4);
const result = naworo.math.calculate("(8 + 4) / 2");
```

### `date`

用于日期格式转换、时间解析和可读化展示。

常用方法：

- `toCommonFormat(time)`
- `format(time, formatStr)`
- `parse(timeStr, formatStr)`
- `toReadable(dateTime)`
- `getAge(gmtBirthday, assumingNow?)`

示例：

```ts
import naworo from "naworo-js";

const text = naworo.date.format(new Date(), "YYYY-MM-DD HH:mm:ss");
const age = naworo.date.getAge("2000-01-01");
```

### `event`

提供轻量事件总线能力。

常用方法：

- `on(eventName, handler)`
- `once(eventName, handler)`
- `off(eventName, handler?)`
- `emit(eventName, payload?)`
- `clear(eventName?)`
- `has(eventName)`
- `listenerCount(eventName)`

示例：

```ts
import naworo from "naworo-js";

const unsubscribe = naworo.event.on("user:login", user => {
  console.log("login user:", user);
});

naworo.event.emit("user:login", { id: 1, name: "Naworo" });
unsubscribe();
```

### `i18n`

用于维护多语言字典和读取国际化内容。

常用方法：

- `getCurrentLanguageCode()`
- `setDictionaries(dictionaries)`
- `getDictionaryByCode(code)`
- `getDictionaryValueByCode(code, languageCode?)`
- `getI18nOfEntity(entity, languageCode?)`
- `getI18nValueOfEntity(entity, arr?, languageCode?)`
- `get(arg1, arg2?, arg3?)`
- `zhToGlobal(valueOfZhCN)`
- `enToGlobal(valueOfEnUS)`

### `storage`

对本地存储做了统一封装，并支持过期时间和简单锁机制。

常用方法：

- `set(key, value, expireInMs?)`
- `setEx(key, value, expireInMs)`
- `get(key)`
- `remove(key)`
- `clearExpired()`
- `lock(key, expireInMs)`
- `unlock(key)`
- `getKeysByPrefix(prefix)`
- `getByPrefix(prefix)`
- `removeByPrefix(prefix)`
- `getAll()`
- `getKeys()`

示例：

```ts
import naworo from "naworo-js";

naworo.storage.set("profile", { name: "Alice" }, 5 * 60 * 1000);

if (naworo.storage.lock("submit-order", 3000)) {
  try {
    console.log("do submit");
  } finally {
    naworo.storage.unlock("submit-order");
  }
}
```

### `util`

提供一些项目内常见的辅助函数。

常用方法：

- `generateUUID()`
- `isEmpty(value)`
- `pxToRpx(px)`
- `rpxToPx(rpx)`
- `sortJsonByKey(json)`
- `firstLetterUpper(str)`
- `readableDistance(m)`
- `readableDistanceReadMode(m)`
- `readableStorage(storage)`
- `readableStorageReadMode(storage)`
- `deepCopy(json)`
- `copyText(text)`

### `request`

对常见请求场景进行了统一封装，包含普通请求和上传请求。

常用方法：

- `sendCustom(request)`
- `send(request)`
- `uploadCustom(request)`
- `upload(request)`
- `get(url, params?, headers?, useCustomRootAddress?)`
- `post(url, data?, headers?, useCustomRootAddress?)`

示例：

```ts
import naworo from "naworo-js";

const response = await naworo.request.get<{ name: string }>("/user/profile");
console.log(response.data);
```

## 自定义实现

每个模块都支持通过 `setImpl(...)` 注入自定义实现，便于测试、平台适配或替换底层逻辑。

```ts
import naworo from "naworo-js";

naworo.math.setImpl({
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b,
  addBatch: (...args) => args.reduce((sum, n) => sum + n, 0),
  subtractBatch: (...args) => args.slice(1).reduce((v, n) => v - n, args[0] ?? 0),
  multiplyBatch: (...args) => args.reduce((sum, n) => sum * n, 1),
  divideBatch: (...args) => args.slice(1).reduce((v, n) => v / n, args[0] ?? 0),
  calculate: expression => Number(expression)
});
```

## 构建

```bash
npm install
npm run build
```

## 发布内容

NPM 发布默认仅包含 `dist/` 目录，源码、测试和本地开发文件不会被打包发布。

---

## English

`naworo-js` is a lightweight JavaScript/TypeScript utility library for Naworo projects. It exports a default toolbox object that groups several reusable modules for browser, H5, and some `uni-app` use cases.

Included modules:

- `math`: arithmetic helpers and expression evaluation
- `date`: formatting, parsing, and age calculation
- `event`: event subscription, emit, once, and cleanup helpers
- `i18n`: dictionary management and localized value lookup
- `storage`: local storage with expiration, prefix queries, and lock helpers
- `util`: UUID, empty checks, unit conversion, deep copy, clipboard helpers
- `request`: wrapped request and upload helpers

## Installation

```bash
npm install naworo-js
```

## Quick Start

```ts
import naworo from "naworo-js";

const sum = naworo.math.add(2, 3);
const formatted = naworo.date.toCommonFormat(new Date());

naworo.event.on("ready", payload => {
  console.log("ready:", payload);
});

naworo.event.emit("ready", { ok: true });

naworo.storage.set("token", "demo-token", 60_000);
const token = naworo.storage.get("token");

console.log({ sum, formatted, token });
```

## Module Overview

### `math`

Useful for simple numeric calculations and batch operations.

Common methods:

- `add(arg1, arg2)`
- `subtract(arg1, arg2)`
- `multiply(arg1, arg2)`
- `divide(arg1, arg2)`
- `addBatch(...args)`
- `subtractBatch(...args)`
- `multiplyBatch(...args)`
- `divideBatch(...args)`
- `calculate(expression)`

### `date`

Useful for date formatting, parsing, and readable time output.

Common methods:

- `toCommonFormat(time)`
- `format(time, formatStr)`
- `parse(timeStr, formatStr)`
- `toReadable(dateTime)`
- `getAge(gmtBirthday, assumingNow?)`

### `event`

A lightweight event bus abstraction.

Common methods:

- `on(eventName, handler)`
- `once(eventName, handler)`
- `off(eventName, handler?)`
- `emit(eventName, payload?)`
- `clear(eventName?)`
- `has(eventName)`
- `listenerCount(eventName)`

### `i18n`

Manages dictionaries and reads localized content.

Common methods:

- `getCurrentLanguageCode()`
- `setDictionaries(dictionaries)`
- `getDictionaryByCode(code)`
- `getDictionaryValueByCode(code, languageCode?)`
- `getI18nOfEntity(entity, languageCode?)`
- `getI18nValueOfEntity(entity, arr?, languageCode?)`
- `get(arg1, arg2?, arg3?)`
- `zhToGlobal(valueOfZhCN)`
- `enToGlobal(valueOfEnUS)`

### `storage`

Wraps local storage with expiration support and a simple lock mechanism.

Common methods:

- `set(key, value, expireInMs?)`
- `setEx(key, value, expireInMs)`
- `get(key)`
- `remove(key)`
- `clearExpired()`
- `lock(key, expireInMs)`
- `unlock(key)`
- `getKeysByPrefix(prefix)`
- `getByPrefix(prefix)`
- `removeByPrefix(prefix)`
- `getAll()`
- `getKeys()`

### `util`

Provides common project-level helper functions.

Common methods:

- `generateUUID()`
- `isEmpty(value)`
- `pxToRpx(px)`
- `rpxToPx(rpx)`
- `sortJsonByKey(json)`
- `firstLetterUpper(str)`
- `readableDistance(m)`
- `readableDistanceReadMode(m)`
- `readableStorage(storage)`
- `readableStorageReadMode(storage)`
- `deepCopy(json)`
- `copyText(text)`

### `request`

Wraps common request and upload flows.

Common methods:

- `sendCustom(request)`
- `send(request)`
- `uploadCustom(request)`
- `upload(request)`
- `get(url, params?, headers?, useCustomRootAddress?)`
- `post(url, data?, headers?, useCustomRootAddress?)`

## Custom Implementations

Each module supports `setImpl(...)`, so you can inject your own implementation for testing, platform adaptation, or custom behavior.

## Build

```bash
npm install
npm run build
```

## Published Package Contents

The published NPM package is intended to include only the `dist/` directory, while source files, tests, and local development assets stay out of the release package.
