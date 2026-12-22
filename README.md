# Shotwell Drywall

[shotwelldrywall.com](https://shotwelldrywall.com/) is a standalone static site. GitHub Pages publishes the root of `main`. There is no build step or third-party runtime.

## Local preview

Run `python3 -m http.server 8767 --bind 127.0.0.1` here and open http://127.0.0.1:8767/. Use a server with HTTP range support for video seeking.

## Media

The Blender film shows an intended vertical taping pass with the prototype head geometry. The mobile base, mast, arm and interior are illustrative. The animation does not establish speed, finish quality or deployment.

- `media/taping.mp4` is a silent, seven-second H.264 loop at 1536 × 864 and 24 fps. The camera uses a fixed lens.
- `media/wall.jpg` is the first frame for initial load and reduced motion. `media/site.jpg` is the social preview.
- The WebP images are separate camera angles from the same scene. The figures in the hardware section follow the same order as the three component descriptions.
- `film.js` handles playback, navigation and the hardware views. Playback waits for user input under reduced motion or data saver. With scripting disabled, the video has native controls and the descriptions remain available.

Keep Blender sources and intermediate renders outside the published folder.
