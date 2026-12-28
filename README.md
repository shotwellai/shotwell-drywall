# Shotwell Drywall

[shotwelldrywall.com](https://shotwelldrywall.com/) is a standalone static site. GitHub Pages serves the root of `main`. There is no build step.

## Preview
Run `python3 -m http.server 8767 --bind 127.0.0.1` from this directory and visit http://127.0.0.1:8767/. Use a server with byte-range support to test seeking.

## Media
- `media/finishing-floor.mp4` is a silent 7-second Blender visualization of mesh taping followed by a joint compound pass. Its 252 frames run at 36 fps in H.264 at 1536 × 864. Both shots use fixed cameras. The arm tilts near the floor, retracts, then travels parallel to the wall with the base. A higher camera angle shows compound on the blade in the second shot. The animation illustrates the intended workflow. Floor clearance and reach are modeled dimensions only.
- `media/roller-pass.jpg` is the first frame and `media/share-v10.jpg` is the social preview. The three crew images are Blender stills of the annotated plan, a night shift and a hotel hallway. The original tool close-ups remain in the product section.
- `film.js` loops the muted background film without controls. Reduced motion and data saver settings keep the still image in place.
- `media/floor-plan.svg` illustrates 32 candidate runs on a typical hotel floor. It is an example for estimating conversations.

Keep editable Blender scenes and intermediate frames outside the published folder.
