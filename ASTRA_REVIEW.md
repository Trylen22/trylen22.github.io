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

## Employer page

### Before you publish

- [ ] Confirm Lucien (BetaFlix) is comfortable being named as co-developer of bf-eval on a public page.
- [ ] Approve the first-person copy, project credits and tools. Confirm the current résumé PDF and the existing demo links are still the ones to share.
- [ ] Confirm permission to distribute the simplified Arduino component geometry and the trainer concept. Check the 240 mm proposal and estimated frame and plate dimensions.
- [ ] Approve the course work for public display, including the A5 temperature series, PID assumptions, Lab 2 thresholds and adapted ladder demo.
- [ ] Confirm ConVision team approval, Matt Williamson’s base CAD credit and Trylen’s redraw, circuit split and power analysis credit. Review the flagged wire crossings, preliminary supply assumptions and public power link before releasing the sheets.
- [ ] Clear the anonymous sawmill description and synthetic walkthrough with the research team under Dr. Mike. No company or employee is named on the page.
- [ ] Confirm the BetaFlix dates, Dr. O’Neal credit, public project name and high-level description.
- [ ] Confirm with Dr. O'Neal/BetaFlix that these published results and the stack description are OK to share publicly.

### What’s on the sheet

I moved the résumé beside the front door and put the trainer behind it. The first thing a visitor can do is turn the assembly. The trainer remains a layout study. The new 162 KB GLB uses the Rev B STEP exterior with simplified stepped housings, terminal recesses and label faces based on the assembly geometry. The Opta sits between the PSU and the expansion. Small mounting contacts and clearances were simplified for the exterior union. Don’t use this mesh for fabrication.

The previous 27,580 triangles included 865 duplicates and 41 degenerates. The replacement is one closed, consistently wound shell with 4,468 welded vertices and 8,976 unique, nondegenerate triangles. The viewer computes flat normals after expanding the indexed triangles.

The old edge pass compared depth against camera distance. In Front view the shallow screen, controls and label steps fell below that threshold. Filtering across faces and displacing the samples could leave only fragments of small details. The trainer now uses 0.14–0.72 m clipping planes, half-float depths relative to the model center, and four exact samples per output pixel. It checks a neighbor’s distance from the local plane and the change in normal, with light hatching on shadow faces. The arm keeps its original shader. The static fallback uses the same new Angled render.

The heat plot takes the nearest logged Temp value to each elapsed second from 0 through 180 in Final_A5.csv. The peak in that sample is 112.93°F. The simulation starts at the same temperature and gains. It combines the three-sample average and integral limits from pid_simulator.py with the heat and loss constants from find_optimal_pid.py. The measured overshoot that the model misses is worth seeing.

The sorter includes the color redraw and four individual circuit sheets. The ladder source paired examples with prepared rungs. I kept its contact and coil drawings and added a parser for one Boolean assignment with AND, OR and NOT. It accepts up to four parallel branches of four contacts each. The separate state diagram follows the Lab 2 rise and hold logic.

**Mill confidentiality.** The source animation describes site-specific operating decisions and identifies equipment. I excluded all three recordings and all source assets. The new animation only borrows the idea of following a branch. Its readings, threshold, checks and outcomes are invented and captioned “illustrative data”.

**BetaFlix roles.** Trylen’s account supplies the three phases from January 2024 through mid-2026. The team built, tested and benchmarked the local system and continued multimodal research and integration after handoff. Trylen led question writing and grading. The 17,000 responses are a collective count for recall questions in 2024–25. The [grader sketch](docs/astra-review/betaflix-grader.png) uses the FAA example to illustrate a decision. The diagram win rate fell from 22.6% under automated grading to 12.3% under human review.

The [rag-archive comparison](docs/astra-review/betaflix-lab.png) uses only Trylen’s description of the private lab. Both 11/11 results apply to hybrid retrieval on the circuits bank at k = 5. The other modes have no reported scores here. The grader example shows why a numeric mismatch can fail even when the wording is close.

**BetaFlix sources and limits.** The pipeline, stack and evaluation summary come from Trylen’s sponsor paragraphs, *Prior Experience* and *Highlights and Results*. The latter supplies both results tables. The early demo counted six questions over five runs. The multimodal percentages use 479 fair comparisons out of 594 graded questions. The tools row sums to 99.9% after rounding. The automated and human figures compare diagram wins.

The [caption comparison](docs/astra-review/betaflix-figure.png) and [phone detail](docs/astra-review/betaflix-detail.png) use the supplied public-domain U.S. government figure from FAA-H-8083-31A, Vol. 1, Fig. 9-80. The question is illustrative. The [pipeline animation](docs/astra-review/betaflix-pipeline.png) and [results](docs/astra-review/betaflix-results.png) run in the page without model calls. No technical order material, private repository content, prompts, deployment details or individual evaluation questions are included.

### Before and after

| View | Desktop 1440×900 | Phone 390×844 |
| --- | --- | --- |
| Door before, 5e84d41 | [![Before](docs/astra-review/door-before-desktop.png)](docs/astra-review/door-before-desktop.png) | [![Before](docs/astra-review/door-before-phone.png)](docs/astra-review/door-before-phone.png) |
| Door after | [![After](docs/astra-review/door-after-desktop.png)](docs/astra-review/door-after-desktop.png) | [![After](docs/astra-review/door-after-phone.png)](docs/astra-review/door-after-phone.png) |
| New Employer page | [![Opta](docs/astra-review/employer-desktop.png)](docs/astra-review/employer-desktop.png) | [![Opta](docs/astra-review/employer-phone.png)](docs/astra-review/employer-phone.png) |
| Heat control | [![PID](docs/astra-review/heat-desktop.png)](docs/astra-review/heat-desktop.png) | [![PID](docs/astra-review/heat-phone.png)](docs/astra-review/heat-phone.png) |

#### Trainer ink pass

Chrome on the RTX 4070 Laptop GPU, 1440×900 viewport. Select a capture to inspect the full panel.

| View | Before · 4d2d60a | After · 8a155e7 |
| --- | --- | --- |
| Angled | [![Angled before](docs/astra-review/opta-angled-before.png)](docs/astra-review/opta-angled-before.png) | [![Angled after](docs/astra-review/opta-angled-after.png)](docs/astra-review/opta-angled-after.png) |
| Front | [![Front before](docs/astra-review/opta-front-before.png)](docs/astra-review/opta-front-before.png) | [![Front after](docs/astra-review/opta-front-after.png)](docs/astra-review/opta-front-after.png) |
| Side | [![Side before](docs/astra-review/opta-side-before.png)](docs/astra-review/opta-side-before.png) | [![Side after](docs/astra-review/opta-side-after.png)](docs/astra-review/opta-side-after.png) |

### Checks and limits

Chrome reported ANGLE Vulkan on the NVIDIA GeForce RTX 4070 Laptop GPU. I routed local requests to checkout files in Playwright. I followed the Employer door, changed views, dragged and used arrow keys, checked all three gains and reset, decoded each wiring sheet, entered valid and invalid logic, exercised all three paths and replayed with reduced motion. Blocking jsDelivr left the static assembly visible and the converter functional. The power analysis returned HTTP 200.

I checked horizontal fit at 320, 390, 768, 851, 900, 1024 and 1440 pixels. The refreshed Employer captures use 1× Chrome viewports. I also exercised the three trainer presets under 2× touch emulation at 390×844, checked arrow and drag orbit, and blocked jsDelivr to verify the refreshed fallback. I switched between caption, image and detail, checked chart widths, and tested pipeline stage selection, reduced motion, pause, replay and completion. For the expanded BetaFlix section I verified the RTX 4070 Vulkan renderer again, checked horizontal fit at 320, 390, 600, 768, 851, 900, 1024 and 1440 pixels, and inspected the grading sketch and lab comparison. I checked image decoding, all three FAA views, bar values and pipeline controls, including reduced motion at 390 pixels. Physical phone performance and mobile Safari remain untested. The page is static and requires no build. Inter Tight uses Google Fonts and live orbit uses the existing Three.js CDN.
