# Rebuild & Rebrand brand guidelines

How to use the Rebuild & Rebrand (R&R) logo, colors and type. The identity is
minimal, technical and made for dark surfaces. It uses one accent color and no
decoration.

The names, tagline and the four brand colors live in
[`brand.json`](brand.json). The logo files in [`assets/`](assets/) draw the name
as shapes, so a rename means drawing new logo files as well as editing
`brand.json`.

## The mark

The mark is the monogram **R&R**: two white Rs with a blue ampersand between
them. It is built from three parts that repeat: a straight stem, a round bowl
and a straight leg. The ampersand reuses the bowl and the leg of the R, which is
the idea behind the name: take something apart, understand the parts, build
with them again.

Construction, in units where the height of the R is 100:

| Part                | Measure                                                                  |
| ------------------- | ------------------------------------------------------------------------ |
| R                   | 64 wide, 100 tall                                                        |
| Stroke of the R     | 18                                                                       |
| Bowl of the R       | outer radius 27, inner radius 9, 54 tall                                 |
| Leg of the R        | straight, from the end of the bowl curve to the baseline, 18 thick       |
| Stroke of the &     | 16, a little lighter because its strokes cross                           |
| Upper loop of the & | outer radius 22.5                                                        |
| Lower bowl of the & | outer radius 27, the same curve as the bowl of the R                     |
| Round tops, bottoms | the & reaches 1.5 past the top and the baseline so it looks equal height |
| Ends of strokes     | every end is a flat, horizontal cut                                      |
| Spacing             | 12 between R and &, 10 between & and R                                   |
| Whole mark          | 233.5 wide, 100 tall (about 2.34 to 1)                                   |

All lettering in the logo files is outlines. No font has to be installed to
view or export them, and they look the same in every browser and renderer.

## Which file to use

| Situation                                   | File                                                        |
| ------------------------------------------- | ----------------------------------------------------------- |
| App, plugin or site icon                    | `assets/monogram-on-dark.svg` (mark on a dark rounded tile) |
| Mark alone on a dark surface                | `assets/monogram.svg`                                       |
| Mark alone on a white or light surface      | `assets/monogram-ink.svg`                                   |
| Header, navigation bar, footer              | `assets/logo-horizontal.svg`                                |
| Cover, title slide, centered layouts        | `assets/logo-stacked.svg` (with the tagline)                |
| Small square spaces, such as the README top | `assets/logo-stacked-name.svg` (mark and name, no tagline)  |
| Link previews on social and chat apps       | `assets/social-card.svg`                                    |

Files ending in `-ink` are the same logos for light surfaces: dark lettering
and a deeper blue, `#1F5FDB`, that stays readable on white.

One-color use is allowed where two colors cannot be printed or shown: the whole
mark in `#F5F5F5` on dark, or the whole mark in `#101114` on light or on the
accent blue. The showcase images use that last form as the small R&R badge.

## Clear space and minimum sizes

- Keep clear space around the logo equal to **one third of the height of the
  mark** on every side. Nothing else enters that space: no text, no icons, no
  edge of the page.
- On the icon tile the mark fills 72% of the width. On the favicon it fills 82%
  so that it survives at 16 pixels; that is the only place the mark is allowed
  closer to an edge.

| Version                   | Smallest width on screen | Note                                    |
| ------------------------- | ------------------------ | --------------------------------------- |
| Mark alone                | 40 px                    | below this, use the icon tile           |
| Icon tile and favicon     | 16 px                    | at 16 px it reads as a white-blue-white |
| Horizontal logo           | 180 px                   | the name is set at about 12 px here     |
| Stacked logo, name only   | 140 px                   |                                         |
| Stacked logo with tagline | 230 px                   | the tagline is unreadable below this    |

## Color

The four brand colors, exactly as in `brand.json`:

| Name      | Hex       | Use                                                     |
| --------- | --------- | ------------------------------------------------------- |
| Primary   | `#101114` | page and image backgrounds                              |
| Secondary | `#23262D` | surfaces: cards, panels, prompt bubbles, selected fills |
| Accent    | `#4F8CFF` | the ampersand, links, focus rings, highlighted values   |
| Text      | `#F5F5F5` | text and the Rs of the mark                             |

Neutral tints derived from them, used for borders and quieter text:

| Hex       | Use on dark surfaces                                         |
| --------- | ------------------------------------------------------------ |
| `#16181C` | window and panel surface that sits on the primary background |
| `#1A1C21` | quiet fills inside figures                                   |
| `#2B2F38` | fills inside illustrations                                   |
| `#30343D` | borders of windows and code blocks                           |
| `#3D424D` | dividers, cell borders, window buttons                       |
| `#555B68` | thin construction lines in figures                           |
| `#6B7280` | box outlines and arrows in figures                           |
| `#8B92A1` | third-level text, small labels                               |
| `#A9AFBC` | second-level text, captions, the tagline                     |

| Hex       | Use on light surfaces                             |
| --------- | ------------------------------------------------- |
| `#FFFFFF` | page background                                   |
| `#FAFAFB` | callout fill                                      |
| `#F4F5F7` | quiet fill                                        |
| `#F1F3F6` | surface fill                                      |
| `#E9EDF5` | selected fill                                     |
| `#D5D9E0` | borders and dividers                              |
| `#C9CFDA` | thin construction lines in figures                |
| `#9AA1AE` | small neutral details in illustrations            |
| `#8A93A3` | neutral dots and marks in figures                 |
| `#7C8494` | box outlines and arrows in figures                |
| `#6B7280` | third-level text                                  |
| `#5A6170` | second-level text                                 |
| `#4A505C` | dark neutral fills in illustrations               |
| `#1F5FDB` | accent for text, links and lines (the "ink" blue) |

### Contrast

Ratios follow WCAG 2. Normal text needs 4.5 to 1 (level AA). Large text and
shapes such as icons and outlines need 3 to 1.

| Text or shape | Background | Ratio  | Passes                       |
| ------------- | ---------- | ------ | ---------------------------- |
| `#F5F5F5`     | `#101114`  | 17.3:1 | AA and AAA                   |
| `#F5F5F5`     | `#23262D`  | 13.9:1 | AA and AAA                   |
| `#A9AFBC`     | `#101114`  | 8.6:1  | AA and AAA                   |
| `#A9AFBC`     | `#23262D`  | 6.9:1  | AA                           |
| `#8B92A1`     | `#101114`  | 6.1:1  | AA                           |
| `#8B92A1`     | `#23262D`  | 4.9:1  | AA                           |
| `#4F8CFF`     | `#101114`  | 5.9:1  | AA                           |
| `#4F8CFF`     | `#23262D`  | 4.7:1  | AA                           |
| `#101114`     | `#4F8CFF`  | 5.9:1  | AA                           |
| `#101114`     | `#F5F5F5`  | 17.3:1 | AA and AAA                   |
| `#6B7280`     | `#101114`  | 3.9:1  | shapes and large text only   |
| `#F5F5F5`     | `#4F8CFF`  | 3.0:1  | no: never light text on blue |
| `#101114`     | `#FFFFFF`  | 18.9:1 | AA and AAA                   |
| `#5A6170`     | `#FFFFFF`  | 6.2:1  | AA                           |
| `#6B7280`     | `#FFFFFF`  | 4.8:1  | AA                           |
| `#1F5FDB`     | `#FFFFFF`  | 5.7:1  | AA                           |
| `#1F5FDB`     | `#E9EDF5`  | 4.8:1  | AA                           |
| `#4F8CFF`     | `#FFFFFF`  | 3.2:1  | shapes and large text only   |

Two rules follow from the table:

1. Text on the accent blue is always `#101114`, never white.
2. On white and light surfaces, blue text and links use `#1F5FDB`. The brand
   blue `#4F8CFF` is for dark surfaces, and on light ones only for the
   ampersand of the mark and other shapes.

## Type

| Role                         | Typeface   | Weight         | Detail                    |
| ---------------------------- | ---------- | -------------- | ------------------------- |
| Wordmark "Rebuild & Rebrand" | Geist      | SemiBold (600) | letter spacing -0.02 em   |
| Tagline in the logo          | Geist      | Regular (400)  | color `#A9AFBC`           |
| Headings                     | Geist      | SemiBold (600) | letter spacing -0.01 em   |
| Body and interface text      | Geist      | Regular (400)  | Medium (500) for emphasis |
| Code, addresses, commands    | Geist Mono | Regular (400)  |                           |

Geist and Geist Mono are free fonts under the SIL Open Font License 1.1
(Copyright 2024 The Geist Project Authors,
<https://github.com/vercel/geist-font>).

Where Geist is not loaded, use the reader's system interface font. These stacks
give that result:

```css
font-family:
  "Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
font-family: "Geist Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
```

Write in sentence case. Set the short name as `R&R` with no spaces.

## Do and don't

Do:

- Use the files as they are, and scale them in proportion.
- Put the logo on `#101114` or `#23262D`. On white or light surfaces use the
  `-ink` files.
- Keep the ampersand blue and the Rs one neutral color.
- Use the blue for one thing at a time: the detail the reader should look at.

Don't:

- Don't retype the logo in a font, and don't swap the ampersand for a plus sign
  or the word "and".
- Don't recolor the Rs, add a second accent color, or put the logo on a photo,
  a gradient or a purple background.
- Don't add glows, shadows, outlines, bevels or gradients to the mark.
- Don't stretch, rotate, tilt or crop the mark, and don't change the spacing
  between the letters.
- Don't put white text on the accent blue.
- Don't use the old pixel lettering, the old name or the old tagline in any
  image.

## Showcase images

The README and website showcase images follow one layout: a real screenshot in
a window frame, beside a panel titled "Your coding agent".

- Background `#101114`, flat. Window surface `#16181C`, border `#30343D`,
  window buttons `#3D424D`, title text `#A9AFBC`.
- The request sits in a `#23262D` bubble. The answer is `#F5F5F5`. Steps and
  notes are `#A9AFBC`.
- The R&R badge is the one-color mark in `#101114` on `#4F8CFF`. Result badges
  ("Evidence", "Built", "Checked") are `#101114` on `#F5F5F5`.
- Code is Geist Mono on `#101114`; the value to notice is `#4F8CFF`.
- The screenshot and every address, number, instruction and file name in it
  stay exactly as captured.

## Assets

Logo sources, in [`brand/assets/`](assets/). SVG files have no fixed pixel size;
the size given is their drawing box.

| Path                                   | Box        | Use                                           |
| -------------------------------------- | ---------- | --------------------------------------------- |
| `brand/assets/monogram.svg`            | 512 × 512  | the mark for dark surfaces, clear background  |
| `brand/assets/monogram-ink.svg`        | 512 × 512  | the mark for light surfaces, clear background |
| `brand/assets/monogram-on-dark.svg`    | 512 × 512  | icon: the mark on a `#101114` rounded tile    |
| `brand/assets/logo-horizontal.svg`     | 449 × 96   | mark and name on one line, dark surfaces      |
| `brand/assets/logo-horizontal-ink.svg` | 449 × 96   | the same for light surfaces                   |
| `brand/assets/logo-stacked.svg`        | 520 × 303  | mark, name and tagline, dark surfaces         |
| `brand/assets/logo-stacked-ink.svg`    | 520 × 303  | the same for light surfaces                   |
| `brand/assets/logo-stacked-name.svg`   | 445 × 267  | mark and name, no tagline, dark surfaces      |
| `brand/assets/social-card.svg`         | 1200 × 630 | sharing card: mark, name, tagline             |

Exports and images in use:

| Path                                                 | Size             | Use                                                        |
| ---------------------------------------------------- | ---------------- | ---------------------------------------------------------- |
| `assets/rebuild-rebrand-plugin.png`                  | 1254 × 1254, RGB | plugin icon named by `brand.json`                          |
| `docs/assets/rebuild-rebrand-logo.png`               | 1024 × 1024, RGB | logo at the top of the README                              |
| `website/public/assets/rebuild-rebrand-icon.png`     | 192 × 192, RGBA  | website and home-screen icon                               |
| `website/public/assets/favicon.svg`                  | 32 × 32 box      | browser tab icon                                           |
| `website/public/assets/social-card.svg`              | 1200 × 630 box   | copy of `brand/assets/social-card.svg`                     |
| `website/artwork/rebuild-rebrand-social-preview.png` | 1200 × 630, RGB  | default link preview for the website                       |
| `website/artwork/*.svg`                              | 1200 × 630 box   | link previews for five guides and case studies             |
| `website/public/assets/figures/*.svg`                | various          | explanatory figures; dark by default, with a light variant |
| `docs/assets/rea-showcases.svg`, `-dark.svg`         | 960 × 263 box    | README showcase strip for light and dark readers           |
| `docs/assets/readme/*.jpg`                           | 1600 × 800       | seven README showcase images                               |
| `website/public/assets/showcase-tabs/*.jpg`          | 2720 × 1280      | seven website showcase images                              |
| `website/public/assets/case-thumbs/*.jpg`            | 800 × 376        | six case-study thumbnails                                  |

PNG exports are the SVG sources rendered in a browser at the listed pixel size.
The figures under `website/public/assets/figures/` are dark by default and
switch to their light colors when the page that shows them sets
`color-scheme: light`.
