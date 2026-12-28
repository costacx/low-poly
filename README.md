# Low Poly

**A low-poly 3D animation skill for AI agents.** Faceted islands, pine trees, rocks, rivers and characters made of flat triangles, each one with its own tone, under a clean light that goes from dawn to night. Any piece can fly apart and come together again. All in code: no 3D models, no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="Hundreds of triangles come together and become a floating island. A robot sits on its edge, fishes in the clouds and takes out the moon"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A cloud of triangles becomes a floating island, with its mountain, its trees and its river. A robot falls from the sky, walks to the edge and sits down to fish. In the second row the sun goes down and something heavy bites. It is the moon. It goes up, the night comes with it, and the signature is made of triangles too.

## Install

```bash
npx skills add costacx/low-poly
```

Or copy `skills/low-poly/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the low-poly skill. Vertical 10-second low-poly video for a travel agency: triangles fly in and become a tropical island with palm trees, a small plane lands on it, and the sun goes down. End with the name of the agency.

> Use the low-poly skill. A low-poly mountain in autumn. Snow falls, a light goes on in the hut, smoke comes out of the chimney, and the camera goes round it slowly.

More prompts, and a step-by-step guide, in the [mini manual](skills/low-poly/MANUAL.md).

## What it does

- **Flat triangles** with their own tone, cut edges and soft shadows.
- **Pieces that come together** from a cloud of triangles, and fly apart.
- **Nature ready to use:** floating islands, mountains with snow, pines, trees, rocks, clouds and rivers that run.
- **Faceted letters** from A to Z, and numbers.
- **Four skies:** dawn, day, sunset and night, and the way from one to another.
- **A camera** that goes round, comes near and goes away.
- **Your own shapes:** any three.js geometry becomes low poly with one function.
- **MP4 export** in any size, with glass notes and small knocks.

## Frames

| | | |
|---|---|---|
| ![The robot fishes at the edge of the island at sunset](media/frame-1.jpg) | ![The moon goes up over the island](media/frame-2.jpg) | ![The signature, in faceted letters under the moon](media/frame-3.jpg) |

## A second example

![Five frames of a low-poly lighthouse from sunset to night](media/example-2.jpg)

A lighthouse comes together on its rock, the night falls, the light goes on and a boat gets home. The scene is in [`examples/lighthouse.js`](skills/low-poly/examples/lighthouse.js), and the manual explains it.

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/low-poly/scripts/requirements.txt
python3 skills/low-poly/scripts/capture.py skills/low-poly/assets sheet   # contact sheet
python3 skills/low-poly/scripts/capture.py skills/low-poly/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/low-poly/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for three.js, the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
