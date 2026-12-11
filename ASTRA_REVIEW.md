# Trylen Stephens / Astra review

**Keep the crooked name. Give the two doors equal weight.** The first thing I remember is the dash hanging off YL. It looks like somebody was working out how to fit their name on a sheet and decided to leave the construction visible. The dot grid earns its place. Then I read “Placeholder” and start wondering which parts I can trust.

## Before

Captured from 8379dfc in Chrome on the RTX 4070 Laptop GPU (ANGLE Vulkan), served from the repo root on port 8372. Phone means a touch viewport in Chrome, at 1× for exact pixel dimensions. The skull uses the existing time control at one second for comparison. I also watched the moving sequence.

| View | Desktop 1440×900 | Phone 390×844 |
| --- | --- | --- |
| Front | [![Front](docs/astra-review/before-home-desktop.png)](docs/astra-review/before-home-desktop.png) | [![Front](docs/astra-review/before-home-phone.png)](docs/astra-review/before-home-phone.png) |
| Intro | [Skull](docs/astra-review/before-skull-desktop.png) | [Skull](docs/astra-review/before-skull-phone.png) |
| Observer | [First work](docs/astra-review/before-observer-desktop.png) | [First work](docs/astra-review/before-observer-phone.png) |
| Paint | [Wall](docs/astra-review/before-paint-desktop.png) | [Wall](docs/astra-review/before-paint-phone.png) |

### At the door

At desktop size the second invitation falls through the bottom of the frame. Its cat is invisible. On the phone I get all of TR / YL– / EN and most of a black rectangle before a single choice is named. That makes an unusually good question, “Why are you here?”, feel like a test. Put the relief and the cat shoulder to shoulder. A university seal and a startled cat tell me more about this person together than either can alone.

An employer gets an unlabeled jump to a PDF. The ten captioned demos already here are harder to find than the résumé. I want one sentence connecting the student to the mill, a clear PDF link and a way to watch the sorter concept. No skills inventory. A curious visitor should be able to touch the cat itself.

### In the dark

The scan is the best piece of direction here. The same pen that traces Louisiana cuts through bone and follows a robot joint. At one second the face is already starting to turn as the ink arrives. Give it a beat of eye contact. Between the expanding cat, almost twelve seconds of camera work and the fade, this is a long admission price, especially when the front link clears the seen flag. Keep Skip, let me replay it deliberately, and let the black survive the cut.

Inter Tight carries the strange line breaks beautifully once. Repeating them at billboard scale beside every work makes OBS / ERV– / ER the permanent exhibit. The arm gets 300 pixels across and the shelf runs out of frame. “Blurb coming” repeats seven times. The paintings have better captions, especially the description of Nocturne's eyespots. Use that specificity everywhere. Tell me what to touch, what will move and whose hand made it. The eye and the mermaid feel related but the eye leads to a dead end.

### Friction and cost

- The fixed return link travels across the work on small screens. The standalone prints use fixed drawing dimensions. A visitor needs the whole composition and a way back.
- The skip button sits under aria-hidden. Focus can go behind the intro. A failed Three.js import can leave the entire gallery under black. Mortimer and the characters accept clicks on divs. The fragmented headings and repeated “Enter” links lose meaning out of context.
- The 1.6 MB skull competes with roughly 3 MB of arm meshes before anyone presses Play. A whole viewport canvas gets cleared for a butterfly about 55 pixels across. Its escape changes the destination mid-curve without resetting progress, so it can jump. Keep its slow flight and fix the path.
- Reduced motion already skips the skull. The eye still zooms and the paint wall still scales. Make the rest of the path as considerate as the entrance.

## Direction

Paper #d7d2cb, graphite #111110, black #000000, bone #efeae2, lamplight #f5c77e. Inter Tight for the signature and quiet, left-aligned captions. Reserve the light for finding your place in the dark.

```
Front     TR     | Why are you here?
          YL–    | relief     cat
          EN ... | Employer   An observer by chance

Observer  title  |         ink in black
          index  |         caption / action
```

I ruled out repeating the front's pair of panels down the gallery. That would put the arm back in a box. Let the paper end at the threshold, the index shrink away on a phone, and each piece set its own scale.

## What I changed and why

**The front is one sheet.** The relief and the cat share a baseline. Their pictures, titles and actions are clickable together. At 390 × 844 you can read both invitations and reach the résumé, sorter concept and demo collection without scrolling. I used one first-person sentence for the mill and school. The engineering evidence lives one click deeper.

**The scan opens into black.** I held the face still as the pen arrives, pulled back during the portrait turn and kept the camera moving through the layers. The sequence now takes about nine seconds after loading, including the fade. It runs once per session with an explicit replay. The native dialog keeps keyboard focus on Skip and supports Escape. A failed or stalled import releases the page.

**The works get the space.** The observer lettering becomes a smaller signature above a desktop index. A single amber dot follows the current work. On phones the title closes up into a word and the pieces follow one another without a fixed overlay. I centered the short captions under the drawings after seeing the arm framed in black. The empty space around the block is part of the demonstration.

**The arm waits for Play.** Its opening image is a 69 KB capture of the actual ink renderer. That defers roughly 3 MB of STL files. The camera now includes the far corner of the shelf. Play falls back to the captioned recording if the live model fails. The butterfly draws into 80 × 80 CSS pixels, starts a new curve at its current position when disturbed and fades while the arm runs. Reduced motion skips the intro, flight, automatic character animation and eye zoom. The transfer and films remain available by choice.

**The smaller paths have endings.** Mortimer and the account marks are buttons. The opened eye offers a route to the mermaid. Her original credit appears verbatim on the film and beside its gallery preview. Bloom and the mermaid have visible pause and resume controls. The standalone prints scale as whole sheets and lead back to the wall. The studio uses its bundled Inter in place of a missing font request.

### After

| View | Desktop 1440×900 | Phone 390×844 |
| --- | --- | --- |
| Front | [![Front](docs/astra-review/after-home-desktop.png)](docs/astra-review/after-home-desktop.png) | [![Front](docs/astra-review/after-home-phone.png)](docs/astra-review/after-home-phone.png) |
| Intro | [Skull](docs/astra-review/after-skull-desktop.png) | [Skull](docs/astra-review/after-skull-phone.png) |
| Observer | [![First work](docs/astra-review/after-observer-desktop.png)](docs/astra-review/after-observer-desktop.png) | [![First work](docs/astra-review/after-observer-phone.png)](docs/astra-review/after-observer-phone.png) |
| Paint | [Wall](docs/astra-review/after-paint-desktop.png) | [Wall](docs/astra-review/after-paint-phone.png) |

### Checks and limits

I followed the root redirect, entered through the cat, watched the scan and full shelf transfer, tested pause, Back, repeat entry, Escape, section links and keyboard activation, opened the pupil and both films, and loaded the six paint works. I compared the original eye, painting and mermaid credit markup, checked local HTML links and verified all 16 PNG dimensions. The front, observer, wall and studio fit at widths of 320, 390, 768, 900, 1024 and 1440 pixels.

These are Chrome viewport checks on the RTX 4070. Actual phone GPU speed, battery use and mobile Safari remain unmeasured. The live 3D scenes still use Three.js from jsDelivr. I blocked that host to verify the gallery and recording fallback. The prompt studio still needs its external p5.js script. The new captions are my draft of Trylen’s voice.
