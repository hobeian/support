<!--
SPDX-FileCopyrightText: 2025-2026 Evgenij Cjura and project contributors
SPDX-License-Identifier: AGPL-3.0-or-later
-->

[English](../WEBSOCKET_API.md) · [帮助首页](README.md)

# 本地 WebSocket API

在可信局域网连接 `ws://hobeian.local/ws`。不支持本地域名解析时，用网关 IP 替换主机名。普通 WS 不加密，请勿映射到公网。

## 连接与认证

每帧发送一个 JSON 对象。`id` 使用递增正整数，`cmd` 区分大小写，参数放入 `args`。启用登录时，第一帧必须使用本机 API 令牌认证，不要使用管理员密码或 MQTT 密码。令牌不应写进 URL、日志或公开代码。

```json
{"id":1,"cmd":"auth","args":{"token":"YOUR_LOCAL_API_TOKEN"}}
```

等待同一 `id` 返回 `ok: true`，再逐条发送下面的请求。失败时读取 `err`，不要反复重试错误令牌。

## 读取与控制

| cmd | 用途 |
|---|---|
| `ping` | 检查连接 |
| `status.get` | 网关状态与版本 |
| `device.list` | 列出设备，复制返回的 ieee |
| `device.get` | 读取设备详情及可用属性 |
| `device.attr.set` | 写入可控属性 |
| `automation.list` | 列出自动化和场景，按 `scene` 布尔值区分 |
| `scene.list` | 仅列出场景 |
| `scene.run` | 一键执行场景 |
| `automation.run` | 手动运行动作，跳过触发条件 |

```jsonl
{"id":2,"cmd":"status.get","args":{}}
{"id":3,"cmd":"device.list","args":{}}
{"id":4,"cmd":"device.get","args":{"ieee":"0x00158D0007A1B2C3"}}
{"id":5,"cmd":"device.attr.set","args":{"ieee":"0x00158D0007A1B2C3","key":"state","value":1}}
{"id":6,"cmd":"automation.list","args":{}}
```

每行单独发送。请求 5 会实际控制设备，请先换成测试设备地址。使用设备支持的键名和 JSON 类型，灯具可在 `args` 中加入 `transition`，单位为秒。

## 执行场景和自动化

需要支持场景的固件。先发第 7 条查询场景，或发上面的第 6 条查询全部记录。响应的 `data` 数组中，`scene: true` 表示场景，`scene: false` 表示自动化。外层 `id` 用于匹配请求和响应，`args.id` 是列表中的数字编号。请先替换示例编号，再逐条发送，避免误操作设备。

```jsonl
{"id":7,"cmd":"scene.list","args":{}}
{"id":8,"cmd":"scene.run","args":{"id":3}}
{"id":9,"cmd":"automation.run","args":{"id":5}}
```

第 8 条仅接受场景编号。第 9 条相当于「立即运行」，即使自动化已停用也会执行，跳过条件和条件持续时间，保留各动作的延时。`ok: true` 表示已启动执行，设备是否生效需另查属性或监听上报。超时后先确认状态，以免重复执行。

## 响应与实时事件

按 `id` 匹配响应，成功时从 `data` 读取结果。设备列表兼容数组和 `data.devices`。主动推送按 `event` 分流，不要当作上一条请求的返回。

```jsonl
{"id":3,"ok":true,"data":{"devices":[]}}
{"event":"attr.bulk","data":[{"ieee":"0x00158D0007A1B2C3","attrs":{"state":1}}]}
```

示例仅展示结构。`attr.bulk` 按 IEEE 合并设备变化，`status.tick` 只覆盖本次出现的字段。写请求成功后，等设备上报或重新读取确认。断线后逐步延长重连间隔，重新认证并获取状态和设备列表。不要自动重发未确认的控制命令。

## Zigbee 和 WiFi 设备管理

登录后，每次向本地 WebSocket 发送一条 JSON。

| 操作 | 请求示例 |
|---|---|
| 允许 Zigbee 入网 | `{"id":1,"cmd":"zigbee.add","args":{"duration":120}}` |
| 停止 Zigbee 入网 | `{"id":2,"cmd":"zigbee.stop","args":{}}` |
| 删除 Zigbee 设备 | `{"id":3,"cmd":"zigbee.remove","args":{"ieee":"00158D0007A1B2C3"}}` |
| 扫描 WiFi 设备 | `{"id":4,"cmd":"wifi.add","args":{"encrypted":false}}` |
| 停止 WiFi 扫描 | `{"id":5,"cmd":"wifi.stop","args":{}}` |
| 删除 WiFi 设备 | `{"id":6,"cmd":"wifi.remove","args":{"mac":"020000000011"}}` |

每次用新的正整数 `id` 关联响应。成功示例 `{"id":1,"ok":true}`，失败示例 `{"id":6,"ok":false,"err":"unknown device"}`。

- 添加命令打开配对窗口，成功响应不代表已有设备加入。停止只关闭窗口，已配对设备保留。Zigbee 的 `duration` 为 1–254 秒，默认 120 秒。删除使用 16 位十六进制 IEEE 地址，默认保留重新入网时可复用的资料。只有需要彻底清除记录时才在 `args` 中加 `"hard":true`。
- WiFi 设备指 ESP-NOW 子设备。扫描 120 秒，每 3 秒广播一次。加密扫描在 `args` 内设置 `"encrypted":true` 和 32 位十六进制 `key`。扫描时密钥会明文广播，请在可信环境操作。删除时填写设备 STA MAC。网关会尝试单播 `remove` 并停止扫描，成功仅代表网关已删除。
- 仍可使用原有命令 `zigbee.permit_join`, `zigbee.permit_join.status`, `device.delete`, `now.open`, `now.close`, `now.remove`, `now.list`.
