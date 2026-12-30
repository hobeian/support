# Hobeian Dashboard 1.9.0

[图标编号预览 · Icon reference](preview.svg) · [JSON](icons.json)

[图标搜索与分类 · Search catalog](catalog.json)

共 200 个图标，01–22 与 1.6.0 完全一致。编号从 1 开始，只能在末尾追加。网关保存数字编号，未指定时自动识别。请保留 JSON 键顺序。

Icons are numbered from 1 in insertion order. Preserve order and append only. The device list and dashboard use the same paths. Firmware must support the new ID range and resource hashes.

![Icon reference](preview.svg)

AGPL-3.0-or-later. Build with `npx esbuild@0.24.2 source.js --bundle --minify --target=es2020 --legal-comments=none --outfile=dashboard.js`.

The following paths were adapted from [Lucide 0.468.0](https://github.com/lucide-icons/lucide/tree/0.468.0) under the [included license](LUCIDE-LICENSE.txt).

lamp-ceiling, lamp-desk, lamp-floor, lamp-wall-up, lamp-wall-down, table-lamp, flashlight, lightbulb-off, sun-dim, moon, eclipse, palette, toggle-right, plug, plug-2, plug-zap, usb, battery-charging, battery-full, gauge, house-plug, door-closed, door-open, blinds, fence, lock-keyhole, lock-keyhole-open, key-round, fingerprint, scan-face, bell-ring, bell-electric, cctv, webcam, siren, shield-check, shield-alert, alarm-smoke, flame, thermometer, thermometer-sun, thermometer-snowflake, droplets, waves, cloud-fog, wind, cloud-rain, cloud-lightning, cloud-sun, snowflake, radar, scan-line, magnet, weight, timer, clock-3, heater, shower-head, bath, toilet, refrigerator, microwave, cooking-pot, coffee, wine, cat, dog, fish, speaker, audio-lines, headphones, mic, radio, music, projector, monitor, gamepad-2, laptop, smartphone, tablet, watch, printer, router, wifi, bluetooth, network, server, hard-drive, cpu, satellite, ethernet-port, nfc, house, building-2, warehouse, sofa, bed-double, bed-single, armchair, baby, trees, flower-2, car, bike, mailbox, trash-2, umbrella, headset, keyboard, mouse, radio-tower, leaf, sprout

## Weather and local time

[MET Norway Locationforecast](https://api.met.no/weatherapi/locationforecast/2.0/documentation) and [GeoNames cities15000](https://download.geonames.org/export/dump/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). City names and coordinates are filtered and rounded. Forecast minima and maxima are sampled from local calendar days. Apparent temperatures are estimates. Sun times and angles use the [NOAA approximation](https://gml.noaa.gov/grad/solcalc/solareqns.PDF). No device state is sent. The browser contacts MET Norway with the selected coordinates and its IP address. Follow [MET terms](https://api.met.no/doc/TermsOfService), including the aggregate traffic limit. Use a caching proxy for high volume.
