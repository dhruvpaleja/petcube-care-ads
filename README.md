# Petcube Care ad concepts (job sample)

Made by Dhruv Paleja for Petcube's remote Creative Strategist role. Not Petcube's website or ads, and not affiliated with Petcube.

Live: https://dhruvpaleja.github.io/petcube-care-ads/

- Three Meta concepts for the Petcube Care subscription (a real customer story, the 30-second daily recap, the free-camera bundle) in 1:1, 4:5 and 9:16, drawn on canvas and saved as PNG.
- A 15-second 9:16 video ad, recorded in the browser to WebM, with an .srt captions file from the same script.
- A one-screen brief per concept for motion designers and video editors, and three product ideas grounded in published customer stories.

Every number and story comes from petcube.com (read 10 Dec 2026). `kit/ads.js` holds the copy and checks; `npm test` fails if an ad uses any other number, runs past Meta's truncation limits, or a video line can't be read in time.

```
npm install
npm run dev
npm run build   # runs the tests first
```
