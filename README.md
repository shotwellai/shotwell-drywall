# Shotwell Drywall

Standalone product introduction at https://shotwelldrywall.com/. GitHub Pages serves the repository root on `main`. There is no build step.

## Preview

Run `python3 -m http.server 8767 --bind 127.0.0.1` here. Open http://127.0.0.1:8767/. To test video seeking, use a server that supports HTTP range requests.

## Film

The SD–01 animation is a concept visualization of a mesh-taping pass. The tape head uses the prototype geometry. The mobile base, mast, arm and interior are illustrative. The film does not establish real-world speed, finish quality or deployment.

- `media/shotwell-drywall.mp4` is a silent, looping H.264 video at 1440 × 810, 24 fps.
- `media/overview.jpg` is the still for initial load and reduced motion. `media/share.jpg` is the social preview.
- `index.html` contains the film description and chapter start times in seconds. Update these with any new edit. The first frames of the three shots are 1, 85 and 151 in Blender.
- `film.js` drives playback, the chapter progress indicator and fullscreen mode. It respects reduced motion and data saver preferences. Without JavaScript the video has native controls.
- `styles.css` contains the layout and player styling. All assets are served locally.

Keep the editable Blender scene and intermediate renders out of the published folder.
