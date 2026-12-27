<!--
SPDX-FileCopyrightText: 2025-2026 Evgenij Cjura and project contributors
SPDX-License-Identifier: AGPL-3.0-or-later
-->

[简体中文](zh-CN/FIRST_20_MINUTES.md) · [Support](README.md)

# Your first 20 minutes with Hobeian Hub Gen 1

You need a powered hub, a phone or computer on the same network, and a Zigbee device. For the example, use a presence sensor and a controllable light. The screenshots below are from [hobeian.local](http://hobeian.local/). Labels can differ by firmware.

## 1. Connect the hub

If firmware is installed, skip flashing. Connect an Ethernet model to your router. For a Wi-Fi model, join the hub's setup access point and configure your home network, then reconnect your phone to that network.

For a blank unit use Chrome or Edge, a USB-C data cable and the [Hobeian flasher](https://hobeian.com/flash/). Select the matching board. Install the Zigbee radio if offered and required, then install the hub firmware. Keep power connected.

## 2. Sign in

Open [the hub](http://hobeian.local/) or its IP address from your router. On an unclaimed hub set the admin password within ten minutes of power-on. Open **Info** and record the firmware and Web UI versions.

![The Info page after first boot: firmware, network, radio and the Help links](images/first-20/01-info.png)

## 3. Pair a device

Open **Devices → Add a device**. While the countdown runs, put the device into pairing mode following its manual. Keep a battery device awake until the interview finishes. Close joining after use.

![Add a device: listening and counting down](images/first-20/02-permit-join.png)

Rename each device so you can recognize it in the editor.

![Paired devices](images/first-20/03-devices.png)

## 4. Check the values

Open the device, trigger the sensor and check its reported attribute and value. Try the lamp's switch. Values and writable controls vary by model.

![A device's live States tab, showing readable values and controls](images/first-20/04-device.png)

## 5. Build a visual automation

Open [Automation & Scenes](http://hobeian.local/#/automation) → **New automation → Graph**. Name it “Hall light”. Use the initial trigger and action cards. Click a card to edit it.

```mermaid
flowchart LR
 A["Presence = 1"] --> B["Hold for 10 s"] --> C["Delay 5 s"] --> D["Turn on hall light"]
```

1. Select the trigger, choose the sensor, select its presence attribute and set the comparison to `= 1`. Use the value you observed if different.
2. Drag **Hold** onto the condition and enter **10 seconds**. If the reading changes to absent before ten seconds, the countdown resets.
3. Select the action, choose the lamp and its writable switch attribute, and set it to the on value. Drag **Delay** onto this action and enter **5 seconds**. Once triggered, the action waits independently.
4. Add other actions by clicking or dragging them from the library. Drag a right-hand port to an action to make it run next. For multiple conditions choose **OR** or **AND**. Use **Arrange**, **Fit** or **Undo** as needed.
5. Check the preview, select **Check DSL**, then **Save** and verify that the automation is enabled. Reopen it to check the saved settings.

Test with the lamp off. Brief presence of less than ten seconds should not trigger it. Clear the sensor and try again. Continuous presence should turn the light on after about 15 seconds from the first matching report. **Run now** only checks the actions. It cannot verify the trigger.

[Troubleshooting](TROUBLESHOOTING.md) · [MQTT](MQTT_API.md) · [WebSocket](WEBSOCKET_API.md)
