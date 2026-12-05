# Performance Notes

Loom Quadrupole renders its playfield with the Canvas 2D API and updates gameplay in the browser. It does not require a build process, server-side game service, or external asset downloads.

## Practical guidance

- Close unusually heavy browser tabs if animation becomes choppy.
- Keep the browser window at a reasonable size on low-powered devices.
- Use a current browser with hardware acceleration enabled where available.
- Reload the page if the canvas stops responding after a browser sleep or tab suspension.

## Debugging slow frames

1. Open the browser developer tools.
2. Check the Console for repeated errors.
3. Temporarily disable unrelated extensions.
4. Compare performance in another current browser.
5. Record the browser version and reproduction steps when reporting the issue.

These are troubleshooting suggestions, not claims of benchmark results. No formal frame-rate benchmark is currently published.
