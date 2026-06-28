Tool use: Claude, Relume, Figma, Webflow, Vscode

I started by using Claude to help brainstorm the concept and generate initial brand assets like the logo and icons, with free images sourced from Unsplash to support the visual direction. From there I used Relume to build out the page layout and component structure, which also gave me a style guide covering typography, colour tokens and spacing. Relume's free plan lets you export directly into Figma via the Relume to Figma plugin, so that became my next step. The export is auto layout on all frames, sections and components.

Once the design was in Figma I spent time renaming all the layers with clear, logical names — a deliberate decision because well-structured Figma layers make the sync to Webflow much more reliable. I used the Figma to Webflow plugin to push the design across, then made several adjustments in Webflow itself: rebuilding the navbar for proper responsive behaviour, refining the layout, adding a marquee animation to the scrolling banner, and setting up accordion interactions for the FAQ section.

After the Webflow prototype was complete, I prepared and organised all the final assets and used Claude again to build the Next.js implementation — providing it with desktop and mobile screenshots, the asset folder, and design token references so it could replicate the design accurately in code.

Then I use Vscode to test the code provided by Claude, ensure everything is well-displayed.