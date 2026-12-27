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
