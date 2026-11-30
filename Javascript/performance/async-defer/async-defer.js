// when should JS load and execute ? async and defer
// when should images be downloaded ? lazy loading
// when should we wait until the user stops doing something ? debouncing
// when should we limit how frequently something runs ? throttling


// Loading perfromance and runtime responsiveness

// html -> scripts -> search bar , scroll 
//     -> media -> images -> 


// one main thread -> dom tree -> script starts executing on main thread -> my thread is blocked , only after the script finishes then only parser can continue creating dom tree 

// Use async for scripts that are independent:

// They do not require the complete DOM.
// They do not rely on another script running first.
// Other scripts do not rely on them running first.

// eg. analytics 

//defer 

//preload ->fetch a critical resource (a font, a hero image, a key script) now, because you know you'll need it very soon.it only downloads the resource early, does not mean it executes it immediately. 
{/* <head>
<link rel="preload" href="font.woff2" as="font" crossorigin/>
<link rel="preload" href="hero.jpg" as="image"/> 
<link rel="preload" href="important.js" as="script"></link>
</head> */}

// prefetch -> fetch a resource that's likely needed for the next navigation, using idle browser time.

{/* <link rel="prefetch" href="/next-page.js"/> */}

// preconnect -> skip ahead on the DNS + TCP + TLS handshake for a domain you're about to request from, so the actual request lands faster.

{/* <img src="[https://images.example.com/product.jpg](https://images.example.com/product.jpg)"/> */}


{/* <script type="module" src="app.js"></script> */}

// your scripts behave lke deffered scripts be default . they also allow u to use import and export . 