# Portfolio roadmap

## Foundation

- [x] Initialize Astro, strict TypeScript, Tailwind CSS, and npm.
- [x] Build a responsive Bento Grid with configurable cards, dark and light themes, and reusable navigation and footer.
- [x] Add clearly labeled placeholder portfolio content and a working, on-demand tile-painting demo.
- [x] Add canonical and Open Graph metadata, local artwork, and the GitHub Pages workflow.
- [x] Compact the homepage into a denser Bento Grid. All 11 cards fit in the first view at the tested laptop and desktop sizes (1280 × 768, 1366 × 768, and 1440 × 900).
- [x] Add a circular profile image and LinkedIn, GitHub, and Resume shortcuts to Overview. Open profile links in new tabs.
- [x] Connect both Resume buttons to the configured PDF download.
- [x] Swap the About me and Overview card positions and grid spans.
- [x] Remove the Overview description.
- [x] Add the About me biography, including 10 years of software development experience.
- [x] Add Overview link spacing, simplify About me, blacken the dark theme backgrounds, and add scrollable project previews.
- [x] Increase card spacing, place Development benefits in the Experience slot, and extend Featured projects through the former AI Engineering slot on desktop.
- [x] Add the scrollable Professional Journey timeline across the former Tech stack and Game Development slots, and move Tech stack to the former Backend Development slot.
- [x] Enlarge the cards, simplify the development benefit arrows, and expand Tech stack with 20 technology logos.
- [x] Shorten and theme the green benefit arrows, place the four-column Tech stack across two rows, and add the Gmail composer shortcut.
- [x] Make the Tech stack skills list vertically scrollable and reduce the icon size.
- [x] Add role tags and shorten the About me introduction.
- [x] Link the vertical About me role buttons to Specialities and replace Interactive Demo with specialty cards that open related project previews.
- [x] Use smaller About me role buttons and matching title case in Specialities.
- [x] Open a dialog from each specialty card with the profile portrait, technology logos, and a placeholder description.
- [x] Add the Game Development specialty description.
- [x] Scale down the specialty portrait and icons when descriptions need more room, and highlight technologies and platforms.
- [x] Add the Full Stack Web Development specialty description.
- [x] Add the AI Engineering and Integration specialty description.
- [x] Load Specialities card summaries and dialog descriptions from editable JSON.
- [x] Update the About me description with the software industry summary.
- [x] Increase the gap between the Overview name and profile links.
- [x] Replace the Overview placeholder with the profile portrait.
- [x] Arrange the About me role buttons horizontally with wrapping on narrow screens.
- [x] Extend Professional Journey and Featured projects into the space freed by Resume and Get in touch.
- [x] Add a Contact link to the navigation that opens the same Gmail composer as Overview.
- [x] Open a Contact dialog with Gmail and WhatsApp shortcuts from the navigation.
- [x] Replace the Overview GitHub and Gmail buttons with Contact and use circular icons in the shared dialog.
- [x] Lighten the Contact dialog backdrop and close the dialog when clicking outside it.
- [x] Show a disabled Discord option in the Contact dialog until its link is configured.
- [x] Enable the Discord contact option with a username and Add Friend instructions.
- [x] Link the Discord contact option to the profile and display the username for friend requests.
- [x] Remove the Add Friend instructions from the Contact dialog.
- [x] Hide the Overview Resume button behind a site setting.

## Verification

- [x] Check the development server (HTTP 200), Astro diagnostics (zero errors or warnings), and production build.
- [x] Verify the layout in Chrome at eight widths from 320 to 1440 px. Theme persistence, keyboard controls, reduced motion, demo hydration, and console checks passed.
- [x] Measure the local production preview with Lighthouse mobile. Performance, accessibility, best practices, and SEO each scored 100.
- [x] Configure `develop` for automatic and manual production deployments, with queued runs and validation before publishing.

## Before the first release

- [x] Replace the Professional Journey sample entries with real work history.
- [x] Remove employment dates from the Professional Journey card.
- [x] Load the Professional Journey work history from an editable JSON file.
- [x] Add complete Featured projects previews and accessible detail dialogs with YouTube players.
- [x] Replace the first Featured projects sample with Attack of the Earthlings and a Steam link.
- [x] Add Gamerize English Learning App to Featured projects with a Google Play link.
- [x] Add Freedom Strike to Featured projects with an App Store link.
- [x] Shorten the Featured projects summaries for Attack of the Earthlings, Gamerize, and Freedom Strike.
- [x] Add Genopets to Featured projects with an App Store link.
- [x] Add EvoCreo to Featured projects with a Google Play link.
- [x] Remove the Backend case study and Applied AI demo sample projects.
- [x] Open every Featured projects link in a new tab.
- [x] Load Featured projects from an editable JSON file.
- [x] Update the portfolio title shown in browser tabs.
- [ ] Replace the placeholder artwork with real project images.
- [ ] Review content and enable GitHub Pages with GitHub Actions after approval.
- [ ] Deploy with approval and verify the published site.

## Future enhancements

- [ ] Add playable or interactive project demos as separate, on-demand experiences.
- [ ] Add project case studies when there is content to publish.
