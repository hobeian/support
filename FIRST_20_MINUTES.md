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

**Firmware** shows the build date and time. **Web UI** shows the date the interface files were last modified. In this example, WiFi is connected and the Zigbee radio is running. The **Help** card links to both API guides.

![Info page showing versions, network status, resources and help links](images/first-20/01-info.png)

## 3. Pair a device

Open **Devices → Add a device**. While the countdown runs, put the device into pairing mode following its manual. Keep a battery device awake until the interview finishes. Close joining after use.

![Add a device: listening and counting down](images/first-20/02-permit-join.png)

Rename each device so you can recognize it in the editor.

![Paired devices](images/first-20/03-devices.png)

## 4. Check the values

Open the device, trigger the sensor and check its reported attribute and value. Try the lamp's switch. Values and writable controls vary by model.

![A device's live States tab, showing readable values and controls](images/first-20/04-device.png)

## 5. Build a visual automation

### Read the graph

Choose components on the left, follow the connections in the center and edit the selected node on the right. Blue cards are conditions, the orange card combines them and green cards are actions. Click the screenshot to enlarge it.

![Graph editor with a presence condition and a time window feeding an AND node and an Alarm action](images/first-20/auto-en.png)

The selected condition checks for `presence = 1`. **Hold for (seconds)** is zero, so there is no minimum duration. **AND** requires the time window to match too. When presence changes to 1 between 00:30 and 01:30, the hub sets the Alarm device's `state` to 1.

### Try it: turn on a hall light when someone arrives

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

## 6. Run a scene with one click

Open [Automation & Scenes](http://hobeian.local/#/automation), choose **New scene** and name it “Welcome home”. A scene has no automatic trigger. Start it from the page or the API.

1. Select the entrance light and set its writable switch attribute to on with a delay of 0.
2. Choose **Add action**. Turn on the living room light with a delay of 5 seconds. Use the attribute and value offered by each device.
3. Save and select **Run now · Welcome home** under **Scenes**. The entrance light should turn on immediately and the living room light about five seconds later.

A scene supports 1–4 actions. Reorder them with the arrows. Each step waits 0–86400 whole seconds before running. The first delay starts when you run the scene. Later delays start after the preceding command is issued, so delays add up. You can also run scenes over [WebSocket](WEBSOCKET_API.md).

[Troubleshooting](TROUBLESHOOTING.md) · [MQTT](MQTT_API.md) · [WebSocket](WEBSOCKET_API.md)
