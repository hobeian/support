# Hobeian 3D Home renderer 3.5.0

The gateway loads this optional browser renderer in a sandbox. It requires WebGL 2. Layouts, credentials and device commands stay on the local side. The gateway pins the SHA-256 of home3d.js. Use a new version directory for changes.

Build with Node.js from this directory:

    npm ci --ignore-scripts
    npx --no-install esbuild view.js --bundle --minify --legal-comments=none --target=es2020 --outfile=home3d.js

view.js is licensed under AGPL-3.0-or-later. Three.js is bundled under its MIT license, reproduced in THREE-LICENSE.txt.





Two-finger pinch zoom follows the midpoint. Run node pinch.cjs to test gestures.
