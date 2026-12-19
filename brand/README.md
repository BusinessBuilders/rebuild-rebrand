# brand

This folder holds the product's identity. Code, manifests, the installer, the
website and the documentation site read the name and colors from here.

| File            | What it is                                                                                                                                                                                          |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `brand.json`    | The one file that names the product: names, tagline, descriptions, package, command, server key, skill and plugin names, publisher, links, colors, the upstream record and the compatibility names. |
| `GUIDELINES.md` | The brand guidelines: the mark, which file to use where, clear space and minimum sizes, colors and contrast, type, and showcase images.                                                             |
| `assets/`       | The monogram and the logo lockups as SVG outlines, in versions for dark and light surfaces, and the sharing card.                                                                                   |

After you edit `brand.json`, run `npm run metadata:generate`, then
`npm run brand:check`. [REBRANDING.md](../REBRANDING.md#rename-the-product-again)
lists every step of a rename, including the files and pictures that need hands.
