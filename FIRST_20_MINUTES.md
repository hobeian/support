<!--
SPDX-FileCopyrightText: 2025-2026 Evgenij Cjura and project contributors
SPDX-License-Identifier: AGPL-3.0-or-later
-->

# Your first 20 minutes with hobeian hub gen1

From unboxing to a Zigbee sensor switching a lamp — no toolchain, no cloud account.

**hobeian hub gen1** is an Ethernet Zigbee hub with its radio built in. Nothing here needs Wi‑Fi setup, a Raspberry Pi or an account with a cloud service.

> All screenshots in this guide were taken at **http://hobeian.local** after the hub was set up.
> If a step does not match what you see, [report a problem](https://github.com/hobeian/support/issues/new?template=bug.yml) or ask in [Discussions](https://github.com/hobeian/support/discussions).

## What you need

- one **hobeian hub gen1**
- a USB‑C **data** cable (charge‑only cables are a classic time sink)
- an Ethernet cable to your router
- **Chrome** or **Edge** on a desktop computer
- a Zigbee device to pair: a contact sensor, a plug or a bulb

## 1. Install the firmware (5 minutes)

1. Open the [Hobeian flasher](https://hobeian.com/flash/) and choose the **hobeian hub gen1** card.
2. Plug the hub's USB‑C data port into your computer, and plug Ethernet into your router **before** you press Install — that is how the flasher finds the hub after it restarts.
3. If the flasher offers **Install the Zigbee radio**, press it once (about a minute). This is a one‑time step for a new hub.
4. Press **Install the hub** and wait about four minutes.

The flasher picks the right image for your hub. If a radio install is skipped, the web UI still works but the Devices page says the radio is not running — see [Troubleshooting](TROUBLESHOOTING.md).

Prefer the command line? The images and `esptool` commands are in the hardware repository's README; the flasher remains the simplest path.

## 2. First boot (2 minutes)

1. When the install finishes, the flasher shows **Open your hub** — click it. A second link with the hub's address and a QR code is shown for a phone on the same network.
2. If the button does not load, open **[http://hobeian.local](http://hobeian.local)** yourself, or use the address your router gave the hub. In the router's client list the hub is called `hobeian`.
3. On the first visit you choose the **admin password**. It is kept as a salted hash; you need it again on any new browser. Do this within ten minutes of plugging the hub in: after that it refuses a new password until you unplug it and plug it back in, so nobody who finds an unclaimed hub later can take it.

![The Info page after first boot: firmware, network, radio and the Help links](images/first-20/01-info.png)

## 3. Pair a device (3 minutes)

1. On **Devices**, press **+ Add a device**. The hub listens for new devices for two minutes and the panel tells you what it sees: joined, reading what it is, ready, or not supported.
2. Put the device into pairing mode. Most sensors: hold the button for about five seconds until the light blinks. Bulbs: switch them off and on five or six times.
3. Stay on the page. The device appears within a minute.

![Add a device: listening and counting down](images/first-20/02-permit-join.png)

Rename it to something short without spaces — `front_door`, `living_room_lamp` — with the pencil button. Automations refer to devices by that name.

![Paired devices](images/first-20/03-devices.png)

## 4. See its values (1 minute)

Open a device. The **States** tab shows what it reports; writable values are controls — a switch for a plug, a slider for brightness, a menu for a mode.

![A device's live States tab, showing readable values and controls](images/first-20/04-device.png)

## 5. Your first automation (3 minutes)

Go to **Rules → + New Rule**. The **Recipe** tab asks what should happen — *Light on when a door opens* — then which door sensor and which light, from the devices you have paired. It shows the rule in one sentence; **Test the action now** switches the light so you know the hub can reach it, and **Save rule** stores it. Open the door.

Behind the recipe is one line of the rules language, visible on the **DSL** tab:

```
ON front_door#contact=0 DO zigbee.set living_room_lamp state 1 ENDON
```

It reads: when `front_door` reports `contact` = 0 (door opened), switch `living_room_lamp` on. The **Help** tab next to the editor lists every trigger and action. A rule that names a device the hub no longer has (renamed, removed) is flagged in the list.

![The New Rule dialog with its Recipe tab and recipe choices](images/first-20/05-rules.png)

## Where next

- **Timers** — open a plug or relay and its **Timers** tab: **On for 30** runs a heater or a fan for half an hour, then the hub switches it off, even through a restart.
- **Automations** — use the **Rules** editor's Help tab for triggers, actions and expressions.
- **MQTT** — Settings → MQTT connects the hub to your broker, for Home Assistant or anything else.
- **Updates** — the **OTA** page takes the URL of a release's `-ota.bin` file and updates the hub in place, web UI included; devices, rules and scripts stay.
- **Backups** — Settings → Backup. **Full backup** saves the whole hub — the Zigbee network, devices, rules, scripts and settings — in one file locked with a password you choose.
- **A device that does not work?** [Ask for support](https://github.com/hobeian/support/issues/new?template=device-request.yml) with the manufacturer and model its Info tab shows.

## Troubleshooting

The short list below. [TROUBLESHOOTING.md](TROUBLESHOOTING.md) has the long one: set‑up window, lost password, updates that roll back, backups.

| What you see | What to do |
|---|---|
| `hobeian.local` does not load | Some Android and older Windows setups do not resolve `.local` names. Use the IP address from your router. |
| The flasher does not list a port | Try another USB‑C cable — many are charge‑only — and another USB port. |
| Info shows the Zigbee radio as not running | Press **Install the Zigbee radio** once in the flasher, then power the hub again. |
| A device never appears | Press **+ Add a device** again (Retry), bring the device within a few metres of the hub, reset it to pairing mode, and watch the **Log** page while it joins. |
| The hub resets over and over after flashing | Reflash with the flasher, which writes the right image for the hub. If that does not help, [report a problem](https://github.com/hobeian/support/issues/new?template=bug.yml). |
