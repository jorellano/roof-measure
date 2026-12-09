# Roof Measure (static MVP, $0)

Type an address, pick your house from the list, get roof squares. No server, no build step, no keys. Everything runs in the browser.

Live site (GitHub Pages): https://jorellano.github.io/roof-measure/

It is a 4-step wizard: address, confirm the roof, pitch, squares and sections.

## Files
- `index.html` (UI + CSS), `app.js` (logic), `wizard.js` (step navigation), `fonts/Inter.ttf`
- `vendor/` (third-party map and data readers)
- `data/ept_index.json`: bounds of the lidar projects, so the right one is chosen with no extra request

## Run locally
    python3 -m http.server 8765
    open http://localhost:8765/?a=21050%20Kimberly%20Ct,%20Lake%20Elsinore,%20CA%2092532
(`?a=` fills the address and shows the house list; opening index.html as file:// will not work because of the wasm/fetch rules.)

## How it works (publicly available data, called straight from the browser)
1. Address: while you type, a list of up to 5 matching houses appears (street, city, ZIP, county). It waits for a pause in typing and remembers recent lookups. If you press Find my roof without picking, the list opens and asks "Which house did you mean?". Only a picked house is measured, using its own location and county. If nothing matches: "We couldn't find that address. Check the city or ZIP."
2. Parcel: only the county the picked address is in is used. If that county has no parcel data, or the parcel can't be reached, the building at the address is measured instead.
3. Outline: building footprints. The building inside the parcel wins. With no parcel, the building at the address point is used.
4. Pitch: defaults to 5/12, labeled "assumed". One tap on "Measure with lidar" fits pitch for each roof face from publicly available lidar data.
5. Squares = plan area x pitch factor x (1 + waste) / 100. Waste is 0, 10 or 15%.

## Limits
- Parcel data covers San Diego, Riverside and Orange counties.
- Building outlines can be about 1% off. An outline cut at a tile edge gets flagged.
- Lidar is a few years old in some areas, so newer roofs or additions will not show.
