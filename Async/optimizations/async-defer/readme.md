Beyond async and defer: preload, prefetch, preconnect
async and defer control when a script executes. But browsers also let you hint what to fetch early and how — before the parser even asks for it.
All three are resource hints, and they are normally written using the HTML <link> element inside <head>.

<link rel="preload"> — fetch a critical resource (a font, a hero image, a key script) now, because you know you'll need it very soon.

<link rel="preload" href="hero.jpg" as="image"> 
You are telling browser - This resource is important for the current page. Start fetching it early.

<link rel="preload" href="font.woff2" as="font" crossorigin>
<link rel="preload" href="hero.jpg" as="image"> 
<link rel="preload" href="important.js" as="script">
Preload downloads the resource early. It doesn't mean execute the JavaScript immediately.

<link rel="prefetch"> — fetch a resource that's likely needed for the next navigation, using idle browser time.

<link rel="prefetch" href="/next-page.js">
Imagine an e-commerce site.
The user is currently here:

Product listing page
and there's a high probability they'll navigate to:

Product details page
Resources for that likely next navigation may be candidates for prefetching.

<link rel="preconnect"> — skip ahead on the DNS + TCP + TLS handshake for a domain you're about to request from, so the actual request lands faster.

<img src="[https://images.example.com/product.jpg](https://images.example.com/product.jpg)">
Before downloading that image, the browser may need to perform work such as DNS lookup and connection establishment.
You can give it a head start:
These are resource hints, not execution hints — they work alongside async/defer, not instead of them. Worth a read in the post-reads.

Quick Reference
External classic script	Fetch while parsing continues?	Execution	HTML order guaranteed?	Typical use
Default	No; parsing pauses	Immediately after fetch	Yes	Intentionally parser-blocking code
async	Yes	As soon as ready; may interrupt parsing	No	Independent scripts
defer	Yes	After parsing, before DOMContentLoaded	Yes	DOM-dependent application scripts
Advanced Boundary: Module Scripts
Modern JavaScript often uses:

<script type="module" src="app.js"></script>
Modern JavaScript applications commonly use modules because they allow us to organize code using import and export. An additional browser-loading benefit is that module scripts behave like deferred scripts by default. They download without blocking HTML parsing and normally execute after parsing is complete. That's why you generally don't need to add defer to a module script.

Adding async means the module and its dependency graph execute as soon as they are ready, potentially before parsing completes.