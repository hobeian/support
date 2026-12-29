<!--
SPDX-FileCopyrightText: 2025-2026 Evgenij Cjura and project contributors
SPDX-License-Identifier: AGPL-3.0-or-later
-->

[English](../MQTT_API.md) · [帮助首页](README.md)

# MQTT API · 设备状态与控制

打开 [MQTT 设置](http://hobeian.local/#/mqtt)，启用客户端并填写服务器、端口、用户名和密码。普通连接常用 1883，TLS 常用 8883。使用可信 CA 或经核对的证书指纹，双向认证需同时提供客户端证书和私钥。保存后等待网关显示已连接。更改启用状态会在新版上触发重启。

示例使用默认根主题 `hobeian`。每台网关使用不同根主题。把 `00158D0007A1B2C3` 换成设备的 16 位大写 IEEE 地址，去掉 `0x`。`+` 只用于订阅，匹配一级。

## 订阅

| 主题 | 内容 |
|---|---|
| `hobeian/availability` | `online` / `offline` |
| `hobeian/devices/+/state` | 所有设备的状态报告 |
| `hobeian/devices/00158D0007A1B2C3/state` | 单台设备的 JSON 状态 |
| `hobeian/bridge/metrics` | 需开启运行指标和 MQTT 推送 |
| `hobeian/log/+` | 开启日志推送后按级别上报 |

示例上报，实际键名及类型取决于设备。

```json
{"ieee":"0x00158D0007A1B2C3","attrs":{"state":1,"brightness":180}}
```

## 发布控制命令

先订阅状态，再对测试灯执行以下命令。将 `broker.lan` 换成实际服务器，按服务器要求配置客户端认证与 TLS。请不要保留控制消息。

```sh
mosquitto_sub -h broker.lan -v -t 'hobeian/devices/+/state'
```

另开一个终端，选择下面一种方式。第一行写单个属性，第二行一次写多个属性。

```sh
mosquitto_pub -h broker.lan -t 'hobeian/devices/00158D0007A1B2C3/state/set' -m '1'
mosquitto_pub -h broker.lan -t 'hobeian/devices/00158D0007A1B2C3/set' -m '{"state":1,"brightness":180,"transition":2}'
```

单属性路径是 `根主题/devices/IEEE/属性名/set`。只写设备支持的可写属性。灯具的 `transition` 为可选渐变秒数。发布成功只代表消息已发送，需核对新的状态上报。没有响应时检查主题大小写、访问权限和设备是否在线。无需开启 Home Assistant 自动发现。

## Zigbee 和 WiFi 设备管理

先订阅 `hobeian/bridge/response`，再向 `hobeian/bridge/request` 发布一条 JSON。使用实际根主题替换 hobeian，选择 QoS 0，关闭 Retain。网关忽略带保留标志的重放消息。请通过代理服务器的 ACL 限制管理主题的发布权限。

| 操作 | 请求示例 |
|---|---|
| 允许 Zigbee 入网 | `{"id":1,"cmd":"zigbee.add","args":{"duration":120}}` |
| 停止 Zigbee 入网 | `{"id":2,"cmd":"zigbee.stop","args":{}}` |
| 删除 Zigbee 设备 | `{"id":3,"cmd":"zigbee.remove","args":{"ieee":"00158D0007A1B2C3"}}` |
| 扫描 WiFi 设备 | `{"id":4,"cmd":"wifi.add","args":{"encrypted":false}}` |
| 停止 WiFi 扫描 | `{"id":5,"cmd":"wifi.stop","args":{}}` |
| 删除 WiFi 设备 | `{"id":6,"cmd":"wifi.remove","args":{"mac":"020000000011"}}` |

每次用新的正整数 `id` 关联响应。成功示例 `{"id":1,"ok":true}`，失败示例 `{"id":6,"ok":false,"error":"unknown device"}`。

- 添加命令打开配对窗口，成功响应不代表已有设备加入。停止只关闭窗口，已配对设备保留。Zigbee 的 `duration` 为 1–254 秒，默认 120 秒。删除使用 16 位十六进制 IEEE 地址，默认保留重新入网时可复用的资料。只有需要彻底清除记录时才在 `args` 中加 `"hard":true`。
- WiFi 设备指 ESP-NOW 子设备。扫描 120 秒，每 3 秒广播一次。加密扫描在 `args` 内设置 `"encrypted":true` 和 32 位十六进制 `key`。扫描时密钥会明文广播，请在可信环境操作。删除时填写设备 STA MAC。网关会尝试单播 `remove` 并停止扫描，成功仅代表网关已删除。
