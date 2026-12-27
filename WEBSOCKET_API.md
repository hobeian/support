<!--
SPDX-FileCopyrightText: 2025-2026 Evgenij Cjura and project contributors
SPDX-License-Identifier: AGPL-3.0-or-later
-->

[简体中文](zh-CN/WEBSOCKET_API.md) · [Support](README.md)

# Local WebSocket API

Connect to `ws://hobeian.local/ws` on a trusted LAN. Substitute the IP address if local name resolution fails. Plain WS is unencrypted. Do not expose it to the Internet.

## Connect and authenticate

Send one JSON object per text frame. Use increasing positive integer IDs, a case-sensitive command and an arguments object. When sign-in is enabled, authenticate first with the local API token. Do not use the admin password or MQTT password. Keep tokens out of URLs, logs and published code.

```json
{"id":1,"cmd":"auth","args":{"token":"YOUR_LOCAL_API_TOKEN"}}
```

Wait for the matching ID and `ok: true` before sending further commands. On failure inspect `err` and avoid retrying an invalid token.

## Read and control

| cmd | Purpose |
|---|---|
| `ping` | Check connectivity |
| `status.get` | Hub state and version |
| `device.list` | List devices and copy an ieee value |
| `device.get` | Get device details and exposed attributes |
| `device.attr.set` | Set a writable attribute |
| `automation.list` | List automations and scenes, distinguished by the boolean `scene` |
| `scene.list` | List only scenes |
| `scene.run` | Start a saved scene |
| `automation.run` | Run actions manually, bypassing conditions |

```jsonl
{"id":2,"cmd":"status.get","args":{}}
{"id":3,"cmd":"device.list","args":{}}
{"id":4,"cmd":"device.get","args":{"ieee":"0x00158D0007A1B2C3"}}
{"id":5,"cmd":"device.attr.set","args":{"ieee":"0x00158D0007A1B2C3","key":"state","value":1}}
{"id":6,"cmd":"automation.list","args":{}}
```

Send each line separately. Request 5 controls a physical device. Substitute a test device first. Match the key and JSON value type to its controls. Lights can take an optional `transition` in seconds inside `args`.

## Run scenes and automations

Use firmware with scene support. Send request 7 for scenes or request 6 above for all entries. In the `data` array, `scene: true` identifies scenes and `scene: false` identifies automations. The outer `id` matches replies. Set `args.id` to the numeric ID from the list. Replace the sample IDs before sending each command to avoid operating the wrong devices.

```jsonl
{"id":7,"cmd":"scene.list","args":{}}
{"id":8,"cmd":"scene.run","args":{"id":3}}
{"id":9,"cmd":"automation.run","args":{"id":5}}
```

Request 8 accepts only scene IDs. Request 9 acts like **Run now**, even for disabled automations. It skips conditions and hold times while preserving action delays. An `ok: true` reply means execution started. Verify device state with attribute reports or a fresh read before retrying a timeout.

## Responses and events

Match replies by `id` and read results from `data`. Device lists may be arrays or under `data.devices`. Route pushes by `event` independently of pending requests.

```jsonl
{"id":3,"ok":true,"data":{"devices":[]}}
{"event":"attr.bulk","data":[{"ieee":"0x00158D0007A1B2C3","attrs":{"state":1}}]}
```

Examples illustrate the envelope. Merge `attr.bulk` entries by IEEE and update only fields present in `status.tick`. Confirm writes through reports or readback. Reconnect with backoff, authenticate again and reload state and devices. Avoid replaying unconfirmed writes.
