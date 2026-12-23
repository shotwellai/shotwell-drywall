# Shotwell Drywall

[shotwelldrywall.com](https://shotwelldrywall.com/) is a standalone static site. GitHub Pages serves the root of `main`. There is no build step.

## Preview
Run `python3 -m http.server 8767 --bind 127.0.0.1` from this directory and visit http://127.0.0.1:8767/. Use a server with byte-range support to test seeking.

## Media
- `media/finishing-stable.mp4` is a silent 10.5-second Blender visualization of mesh taping followed by a joint compound pass. Its 252 frames run at 24 fps in H.264 at 1536 × 864. Both shots use fixed cameras with changing daylight. They illustrate the intended workflow. The footage is not a field performance test.
- `media/room.jpg` is the first frame and `media/share-v4.jpg` is the social preview. The WebP files show the tape and mud tools.
- `film.js` handles playback and the local worksheet. Reduced motion and data saver require manual playback. Visitors can pause with the corner button or by clicking the video.
- The worksheet calculates gross labor value from the entered number of joints, minutes saved per joint and loaded hourly rate. The example is hypothetical. The site does not store or send the inputs.

Keep editable Blender scenes and intermediate frames outside the published folder.
