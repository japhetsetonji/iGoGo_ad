# logo/

Drop the real I-GoGo logo here (SVG preferred).

- The boilerplate currently recreates the logo as inline SVG in
  `src/components/IGoGoLogo.tsx` (navy runner + red "I-GO / GO" block).
- The original supplied artwork is kept here as `i-gogo-logo.png` for reference.

To use a real file in the video, place it in `/public` (e.g.
`public/logo.svg`) and load it with `staticFile("logo.svg")`, or import an
inline `.svg` directly into `IGoGoLogo.tsx`.
