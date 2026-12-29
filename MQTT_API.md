<!--
SPDX-FileCopyrightText: 2025-2026 Evgenij Cjura and project contributors
SPDX-License-Identifier: AGPL-3.0-or-later
-->

[简体中文](zh-CN/MQTT_API.md) · [Support](README.md)

# MQTT API · Device reports and commands

Open [MQTT](http://hobeian.local/#/mqtt), enable the client and enter the broker host, port and login. Typical ports are 1883 for plain MQTT and 8883 for TLS. Use a trusted CA or verified fingerprint. For mutual TLS supply both client certificate and key. Save and wait for Connected. Changing the enable switch can restart the hub.

Examples use the default root `hobeian`. Use a distinct root per hub. Replace `00158D0007A1B2C3` with 16 uppercase IEEE hex digits without `0x`. The `+` wildcard matches one subscription level.

## Subscribe

| Topic | Payload |
|---|---|
| `hobeian/availability` | `online` / `offline` |
| `hobeian/devices/+/state` | State reports from all devices |
| `hobeian/devices/00158D0007A1B2C3/state` | One device, JSON |
| `hobeian/bridge/metrics` | Enable metrics and MQTT publishing |
| `hobeian/log/+` | Optional log stream by severity |

Example report. Keys and value types depend on the device.

```json
{"ieee":"0x00158D0007A1B2C3","attrs":{"state":1,"brightness":180}}
```

## Publish commands

Subscribe before controlling a test light. Replace `broker.lan` and configure authentication and TLS as required by your broker. Keep retain off for commands.

```sh
mosquitto_sub -h broker.lan -v -t 'hobeian/devices/+/state'
```

In a second terminal choose one example. The first sets one attribute and the second sets several.

```sh
mosquitto_pub -h broker.lan -t 'hobeian/devices/00158D0007A1B2C3/state/set' -m '1'
mosquitto_pub -h broker.lan -t 'hobeian/devices/00158D0007A1B2C3/set' -m '{"state":1,"brightness":180,"transition":2}'
```

The single-attribute path is `root/devices/IEEE/key/set`. Only write supported controls. Optional `transition` is in seconds for lights. Verify a fresh state report after publishing. If nothing changes, check case, broker permissions and device availability. Home Assistant discovery is optional.

## Manage Zigbee and WiFi devices

Subscribe to `hobeian/bridge/response` before publishing one JSON object to `hobeian/bridge/request`. Substitute your configured root. Use QoS 0 with Retain off. The hub ignores retained replays. Restrict publishing to this request topic with broker ACLs.

| Action | Request |
|---|---|
| Open Zigbee joining | `{"id":1,"cmd":"zigbee.add","args":{"duration":120}}` |
| Stop Zigbee joining | `{"id":2,"cmd":"zigbee.stop","args":{}}` |
| Remove Zigbee device | `{"id":3,"cmd":"zigbee.remove","args":{"ieee":"00158D0007A1B2C3"}}` |
| Scan WiFi devices | `{"id":4,"cmd":"wifi.add","args":{"encrypted":false}}` |
| Stop WiFi scan | `{"id":5,"cmd":"wifi.stop","args":{}}` |
| Remove WiFi device | `{"id":6,"cmd":"wifi.remove","args":{"mac":"020000000011"}}` |

Use a fresh positive integer `id` to match replies. Success `{"id":1,"ok":true}`, failure `{"id":6,"ok":false,"error":"unknown device"}`.

- Add opens a pairing window. Success does not confirm a join. Stop closes the window and keeps existing devices. Zigbee `duration` accepts 1–254 seconds and defaults to 120. Use a 16-digit hexadecimal IEEE address. Removal retains settings for rejoining by default. Only add `"hard":true` to `args` to purge the record.
- WiFi means ESP-NOW devices. Scans run for 120 seconds with a broadcast every three seconds. For encrypted unicast set `"encrypted":true` and a 32-hex-digit `key` in `args`. Scans broadcast this key in clear text. Use a trusted environment. Remove by STA MAC. The hub stops scanning and attempts a unicast `remove`. Success confirms local removal only.
