// Auto-generated: exact report markup (styles live in app/globals.css,
// animations in components/Report.jsx). Edit content here.
export const REPORT_HTML = String.raw`<div class="hero">
  <canvas id="contours" aria-hidden="true"></canvas>
  <div class="wrap">
    <div class="hero-tag rv">
      <span class="kicker"><span class="dot"></span>UI/UX &amp; Motion Audit</span>
      <span class="kicker">Prepared for SpatialTechSolutions</span>
      <span class="kicker">July 2026</span>
    </div>
    <h1 class="title rv">The product moves. The <em>website</em> sits still.</h1>
    <p class="lede rv">SpatialTechSolutions sells autonomous, agentic maps &mdash; &ldquo;ask for spatial work in plain English, see it done on your map.&rdquo; The site that sells it is a clean but motionless brochure: system fonts, a default palette, and a static screenshot where a living map should be. This is the gap &mdash; and the opportunity to own a look no competitor has.</p>

    <div class="vitals rv" role="group" aria-label="Current site vitals">
      <div class="vital bad"><b data-count="0">0</b><span>Custom / brand typefaces &mdash; system-ui only</span></div>
      <div class="vital bad"><b data-count="0">0</b><span>Animation libraries loaded</span></div>
      <div class="vital bad"><b data-count="0">0</b><span>Scroll-triggered reveals</span></div>
      <div class="vital"><b data-count="11031" data-suffix="px">0</b><span>Static page, 12 sections, no motion</span></div>
    </div>

    <div class="scrollcue rv"><span class="ln"></span>Scroll &mdash; audit, plan, benchmarks &amp; roadmap</div>
  </div>
</div>

<!-- VERDICT -->
<section class="band">
  <div class="wrap">
    <div class="verdict-grid">
      <div class="rv">
        <div class="sec-head"><span class="waypoint">00<small>DIAGNOSIS</small></span>
          <div><p class="eyebrow">The one-line read</p></div>
        </div>
        <p class="verdict">The foundations are <span class="hl">genuinely strong</span>. What&rsquo;s missing is a <span class="hl">point of view</span> &mdash; a visual identity and motion language that make the site feel as alive and intelligent as the platform it&rsquo;s selling.</p>
      </div>
      <div class="rv">
        <p style="color:var(--bone-dim)">Built on Next.js + Tailwind with clean information architecture, sharp copywriting, and real product evidence, the site does the fundamentals right. But it reads like a well-built template: nothing on the page could only belong to a <em>geospatial</em> company, and nothing moves. Buyers evaluating an &ldquo;AI-powered, autonomous&rdquo; platform expect the marketing surface to feel that way too. Right now it doesn&rsquo;t &mdash; and neither does any direct competitor, which is exactly why there&rsquo;s room to win.</p>
      </div>
    </div>
  </div>
</section>

<!-- SCORECARD -->
<section>
  <div class="wrap">
    <div class="sec-head rv"><span class="waypoint">01<small>34.041&deg;N</small></span>
      <div><p class="eyebrow">Current-state scorecard</p><h2>What the code actually shows</h2></div>
    </div>
    <p class="sec-intro rv">Not opinion &mdash; measured directly from the live site&rsquo;s DOM and computed styles.</p>
    <div class="cards rv">
      <div class="metric"><div class="n" data-count="1">0</div><div class="lab">font family, site-wide</div><div class="sub">system-ui stack &mdash; zero brand type</div></div>
      <div class="metric"><div class="n" data-count="0">0</div><div class="lab">motion libraries</div><div class="sub">no GSAP &middot; Framer &middot; Lenis &middot; Lottie</div></div>
      <div class="metric"><div class="n" data-count="0">0</div><div class="lab">scroll-reveal elements</div><div class="sub">page renders fully static</div></div>
      <div class="metric ok"><div class="n" data-count="12">0</div><div class="lab">content sections</div><div class="sub">strong IA &amp; structure</div></div>
      <div class="metric ok"><div class="n" data-count="17">0</div><div class="lab">real product screenshots</div><div class="sub">credible, evidence-first</div></div>
      <div class="metric"><div class="n" data-count="1">0</div><div class="lab">accent colour</div><div class="sub">default Tailwind teal #0EA5A4</div></div>
    </div>
  </div>
</section>

<!-- WORKS -->
<section class="band">
  <div class="wrap">
    <div class="sec-head rv"><span class="waypoint">02<small>KEEP</small></span>
      <div><p class="eyebrow">What already works</p><h2>Don&rsquo;t rebuild &mdash; build on this</h2></div>
    </div>
    <p class="sec-intro rv">A redesign should protect these. They&rsquo;re the reason the site already earns trust.</p>
    <ul class="pill-list rv">
      <li><b>Clear information architecture.</b> Products / Solutions / Platform / Services / Resources &mdash; buyers can self-navigate by intent.</li>
      <li><b>Excellent, specific copy.</b> &ldquo;Ask for spatial work in plain English&rdquo; is a genuinely strong, differentiated message.</li>
      <li><b>Evidence-first credibility.</b> Real workspace screenshots, a 79-tool registry, human-in-the-loop framing.</li>
      <li><b>Consistent component system.</b> One card language, one icon style, disciplined spacing.</li>
      <li><b>Fast, modern base.</b> Next.js, a single CSS bundle, lazy-loaded imagery.</li>
      <li><b>Accessibility basics present.</b> Descriptive alt text, semantic landmarks, real heading order.</li>
    </ul>
  </div>
</section>

<!-- GAPS -->
<section>
  <div class="wrap">
    <div class="sec-head rv"><span class="waypoint">03<small>FIX</small></span>
      <div><p class="eyebrow">What holds it back</p><h2>Nine gaps between &ldquo;clean&rdquo; and &ldquo;unforgettable&rdquo;</h2></div>
    </div>
    <p class="sec-intro rv">Each is specific, evidenced, and fixable. Together they&rsquo;re why the site reads as templated.</p>
    <div class="gap-grid">
      <div class="gap rv"><div class="id">Gap 01 &middot; Motion</div><h3>The site is completely static</h3><p>No scroll reveals, no micro-interactions, no ambient movement. A visitor scrolls 11,000px and nothing responds. For a product about <em>autonomous</em> workflows, stillness undercuts the story.</p><div class="ev">Evidence: 0 animation libraries, 0 reveal/transition classes in the DOM.</div></div>
      <div class="gap rv"><div class="id">Gap 02 &middot; Typography</div><h3>No typographic identity</h3><p>The entire site renders in the OS system font. It&rsquo;s legible, but it gives the brand zero voice &mdash; the single biggest reason the page feels like a starter template.</p><div class="ev">Evidence: one font-family across all h1&ndash;p &mdash; <code>ui-sans-serif, system-ui...</code></div></div>
      <div class="gap rv"><div class="id">Gap 03 &middot; Colour</div><h3>A default palette, not a brand one</h3><p>Teal-on-off-white is straight from the Tailwind swatch. Nothing in the colour system says <em>maps, terrain, or the subsurface</em> &mdash; the world this company lives in.</p><div class="ev">Evidence: accent #0EA5A4 on #F7FAFB; no secondary system.</div></div>
      <div class="gap rv"><div class="id">Gap 04 &middot; The hero</div><h3>The hero contradicts its own promise</h3><p>The headline promises &ldquo;see it done on your map.&rdquo; Beside it sits a frozen JPEG. The most important moment on the site proves the opposite of its claim.</p><div class="ev">Evidence: hero visual is a static <code>&lt;img&gt;</code>, not a demo.</div></div>
      <div class="gap rv"><div class="id">Gap 05 &middot; Signature</div><h3>Nothing memorable to hold onto</h3><p>There is no single element a visitor would describe afterwards &mdash; no interactive map, no animated globe, no spatial motif. The brand has no visual anchor.</p><div class="ev">Evidence: decorative language is limited to line icons.</div></div>
      <div class="gap rv"><div class="id">Gap 06 &middot; Depth</div><h3>Cards are flat and inert</h3><p>Uniform white cards with faint shadows and no hover feedback. Interactive elements don&rsquo;t look interactive; the surface feels like a document, not a product.</p><div class="ev">Evidence: no elevation/transform states on cards or links.</div></div>
      <div class="gap rv"><div class="id">Gap 07 &middot; Pacing</div><h3>A long scroll with no reward</h3><p>Twelve stacked sections at 11,000px with heavy uniform padding. Without motion or rhythm to pace it, the page asks for patience it never repays.</p><div class="ev">Evidence: 11,031px height, near-identical section cadence.</div></div>
      <div class="gap rv"><div class="id">Gap 08 &middot; Product shots</div><h3>Screenshots sit there passively</h3><p>Strong screenshots are shown as plain images &mdash; no device framing, parallax, zoom-on-hover, or annotated hotspots to guide the eye to what matters.</p><div class="ev">Evidence: raw <code>&lt;img&gt;</code> in figures, no interaction.</div></div>
      <div class="gap rv"><div class="id">Gap 09 &middot; Data</div><h3>The numbers don&rsquo;t earn attention</h3><p>&ldquo;2 &middot; 79+ &middot; 8 &middot; 100%&rdquo; are quietly printed. Live count-ups and a small data-viz treatment would make the proof points land.</p><div class="ev">Evidence: static text nodes, no animation on scroll.</div></div>
    </div>
  </div>
</section>

<!-- PLAN -->
<section class="band">
  <div class="wrap">
    <div class="sec-head rv"><span class="waypoint">04<small>PLAN</small></span>
      <div><p class="eyebrow">The recommendation</p><h2>A motion &amp; identity system, in seven moves</h2></div>
    </div>
    <p class="sec-intro rv">Concrete techniques and the tools to ship them. Everything below degrades gracefully and respects <code>prefers-reduced-motion</code>.</p>

    <div class="rec rv"><div class="rk">A</div><div>
      <h3>Lay a motion foundation</h3>
      <p>Add a proper animation stack. GSAP + ScrollTrigger for orchestrated, scroll-scrubbed timelines; Lenis for smooth, weighted scrolling that makes every reveal feel intentional. On a Next.js codebase, Framer Motion is the natural choice for React-component transitions and page routing.</p>
      <div class="tags"><span class="tag">GSAP</span><span class="tag">ScrollTrigger</span><span class="tag">Lenis smooth-scroll</span><span class="tag">Framer Motion</span></div>
    </div></div>

    <div class="rec rv"><div class="rk">B</div><div>
      <h3>Give the brand a voice through type</h3>
      <p>Replace system-ui with a deliberate pairing: a characterful display face for headlines and a clean grotesque for body &mdash; the fastest, cheapest way to erase the &ldquo;template&rdquo; feeling. Animate headlines on entrance with a per-line or per-word mask reveal.</p>
      <div class="tags"><span class="tag a">Display + grotesque pairing</span><span class="tag a">e.g. GT Alpina &middot; S&ouml;hne &middot; Neue Montreal</span><span class="tag">Splitting.js line reveals</span></div>
    </div></div>

    <div class="rec rv"><div class="rk">C</div><div>
      <h3>Build a cartographic visual language</h3>
      <p>Derive the whole system from the subject: contour lines, coordinate grids, graticules, elevation shading, survey markers. Colour drawn from terrain and bathymetry rather than a UI swatch. This is what makes the design unmistakably <em>geospatial</em> &mdash; the motif you&rsquo;re reading in this very report.</p>
      <div class="tags"><span class="tag a">Contour &amp; grid motifs</span><span class="tag a">Terrain-derived palette</span><span class="tag">Coordinate typographic system</span></div>
    </div></div>

    <div class="rec rv"><div class="rk">D</div><div>
      <h3>Make the hero prove the promise</h3>
      <p>Replace the frozen screenshot with a living moment: a prompt types itself in plain English, a master-agent routes it, and a map layer animates into place &mdash; buffers drawing, wells lighting up, a change-detection layer fading in. The headline&rsquo;s claim, demonstrated in three seconds.</p>
      <div class="tags"><span class="tag">Typed-prompt sequence</span><span class="tag">MapLibre GL / deck.gl</span><span class="tag">Lottie / scripted canvas</span></div>
    </div></div>

    <div class="rec rv"><div class="rk">E</div><div>
      <h3>Choreograph the scroll</h3>
      <p>Turn the long page into a guided tour: pinned sections, a horizontally-scrolling gallery for the six platform capabilities, parallax on product shots, and staggered reveals that pace the read. The scroll becomes the narrative device it currently isn&rsquo;t.</p>
      <div class="tags"><span class="tag">Pinned sections</span><span class="tag">Horizontal scroll gallery</span><span class="tag">Parallax + stagger</span></div>
    </div></div>

    <div class="rec rv"><div class="rk">F</div><div>
      <h3>Reward the small interactions</h3>
      <p>Count-up statistics, hover elevation and map-ping cursors on cards, magnetic buttons, animated line-icons, and annotated hotspots over screenshots. Small, cheap, and the difference between &ldquo;document&rdquo; and &ldquo;product.&rdquo;</p>
      <div class="tags"><span class="tag">Count-up stats</span><span class="tag">Magnetic buttons</span><span class="tag">Animated hotspots</span></div>
    </div></div>

    <div class="rec rv"><div class="rk">G</div><div>
      <h3>Ship one signature moment</h3>
      <p>Own a single interactive centerpiece &mdash; an ambient rotating 3D globe with live well/AOI pins, or an agent-workflow that animates from prompt &rarr; tools &rarr; mapped result. One thing every visitor remembers and describes to a colleague.</p>
      <div class="tags"><span class="tag a">Interactive globe &middot; globe.gl / three.js</span><span class="tag a">Agent-workflow animation</span></div>
    </div></div>
  </div>
</section>

<!-- BEFORE / AFTER -->
<section>
  <div class="wrap">
    <div class="sec-head rv"><span class="waypoint">05<small>SHOW</small></span>
      <div><p class="eyebrow">Before &rarr; after</p><h2>The same message, told with motion &amp; identity</h2></div>
    </div>
    <p class="sec-intro rv">Left: the live hero today. Right: a directional concept &mdash; cartographic ground, display type, and a self-typing prompt that animates a result onto the map. Illustrative, not final art.</p>
    <div class="ba">
      <figure class="frame rv" style="margin:0">
        <div class="cap"><span>Hero &mdash; today</span><span class="now">&#9679; Static</span></div>
        <div class="body"><img src="/hero-sts.jpg" alt="Current SpatialTechSolutions hero: system-font headline beside a static product screenshot on a white background."></div>
      </figure>
      <div class="frame rv">
        <div class="cap"><span>Hero &mdash; direction</span><span class="next">&#9679; Live &amp; animated</span></div>
        <div class="body"><div class="mock" id="mock">
          <div class="mgrid"></div>
          <div class="meyebrow">&#9678; 34.0522&deg; N, 118.2437&deg; W &middot; LIVE</div>
          <h2 class="mh" style="max-width:14ch">Ask in plain English. <em>Watch it land</em> on the map.</h2>
          <div class="prompt"><span style="color:var(--amber)">&#10095;</span><span id="typed"></span><span class="caret"></span></div>
        </div></div>
      </div>
    </div>
  </div>
</section>

<!-- SIGNATURE -->
<section class="band">
  <div class="wrap">
    <div class="sec-head rv"><span class="waypoint">06<small>OWN IT</small></span>
      <div><p class="eyebrow">The signature idea</p><h2>&ldquo;The Living Map&rdquo;</h2></div>
    </div>
    <div class="sig">
      <div class="rv">
        <p class="big">One centerpiece the brand owns: an ambient map that&rsquo;s always <em>doing something</em> &mdash; pins pulsing on monitored wells, a scan sweep passing over terrain, contours breathing. It says &ldquo;this platform is watching the physical world in real time,&rdquo; without a word of copy.</p>
        <p style="color:var(--bone-dim)">Placed in the hero and echoed as a quiet motif throughout, it becomes the thing people remember and describe. It&rsquo;s also honest to the product &mdash; every animation maps to a real capability: wells, AOIs, change detection, agent runs.</p>
      </div>
      <div class="sig-visual rv"><canvas id="sigcanvas" aria-hidden="true"></canvas></div>
    </div>
  </div>
</section>

<!-- COMPETITORS -->
<section>
  <div class="wrap">
    <div class="sec-head rv"><span class="waypoint">07<small>LANDSCAPE</small></span>
      <div><p class="eyebrow">Competitors &amp; benchmarks</p><h2>Who to measure against &mdash; and what to take</h2></div>
    </div>
    <p class="sec-intro rv">Live links, grouped by how they matter to SpatialTechSolutions. The design leaders sit in the first group; the incumbents and specialists define the market you&rsquo;re selling into.</p>

    <div class="bench rv">
      <figure><img src="/felt.jpg" alt="Felt homepage hero: a large serif headline on a dark olive-green background with a subtle continent silhouette and a live map product below.">
        <figcaption><b>Felt</b> &mdash; the design bar for cloud GIS.<span class="m">&#9656; Serif display &middot; dark atmospheric ground &middot; GSAP &middot; live embedded map</span></figcaption></figure>
      <figure><img src="/carto.jpg" alt="CARTO homepage hero: 'The Agentic GIS Platform' in bold type on a deep navy world-map background, with a live workflow canvas and an AI assistant widget.">
        <figcaption><b>CARTO</b> &mdash; the direct &ldquo;agentic GIS&rdquo; rival.<span class="m">&#9656; Colour-accented headline &middot; background video &middot; in-page AI assistant</span></figcaption></figure>
    </div>

    <div class="comp-group rv">
      <h3>Design leaders &mdash; modern web GIS &amp; location intelligence</h3>
      <p class="gdesc">// study these for motion, type, and hero craft &mdash; this is the level to beat</p>
      <div class="comp"><div class="name">Felt<small>felt.com</small></div><p class="steal"><b>Take:</b> characterful serif + grotesque pairing, dark atmospheric palette, and a real map embedded live in the hero.</p><div class="go"><a href="https://felt.com/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">CARTO<small>carto.com</small></div><p class="steal"><b>Take:</b> a colour-accented keyword in the headline, ambient background video, and an on-page AI assistant &mdash; the agentic story, shown.</p><div class="go"><a href="https://carto.com/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">Atlas.co<small>atlas.co</small></div><p class="steal"><b>Take:</b> crisp product-led storytelling and interactive map embeds; also runs the &ldquo;alternatives&rdquo; content that buyers read.</p><div class="go"><a href="https://atlas.co/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">Mapbox<small>mapbox.com</small></div><p class="steal"><b>Take:</b> the gold standard for live, interactive maps as hero content rather than screenshots.</p><div class="go"><a href="https://www.mapbox.com/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
    </div>

    <div class="comp-group rv">
      <h3>AI-geospatial peers &mdash; the closest strategic rivals</h3>
      <p class="gdesc">// same &ldquo;AI + spatial&rdquo; pitch; watch how they dramatize autonomy</p>
      <div class="comp"><div class="name">Wherobots<small>wherobots.com</small></div><p class="steal"><b>Take:</b> &ldquo;AI context engine for the physical world&rdquo; &mdash; dark technical aesthetic, spatial-AI positioning aimed at builders.</p><div class="go"><a href="https://wherobots.com/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">CARTO &mdash; AI Agents<small>carto.com/ai-agents</small></div><p class="steal"><b>Take:</b> the direct competitor&rsquo;s dedicated agentic-GIS page &mdash; study how they frame governed AI on spatial data.</p><div class="go"><a href="https://carto.com/ai-agents/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">Fused.io<small>fused.io</small></div><p class="steal"><b>Take:</b> developer-first, code-meets-map framing for spatial data pipelines.</p><div class="go"><a href="https://www.fused.io/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
    </div>

    <div class="comp-group rv">
      <h3>Enterprise incumbents &mdash; the market you sell into</h3>
      <p class="gdesc">// heavy, feature-dense sites &mdash; the &ldquo;safe&rdquo; choice you differentiate against</p>
      <div class="comp"><div class="name">Esri ArcGIS<small>esri.com</small></div><p class="steal"><b>Take:</b> the category leader; note how much they lean on video and story &mdash; and where they feel corporate/slow.</p><div class="go"><a href="https://www.esri.com/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">Hexagon<small>hexagon.com</small></div><p class="steal"><b>Take:</b> polished enterprise motion and cinematic hero video across a huge portfolio.</p><div class="go"><a href="https://hexagon.com/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">Bentley Systems<small>bentley.com</small></div><p class="steal"><b>Take:</b> infrastructure-digital-twin visual language &mdash; 3D and reality-capture heavy.</p><div class="go"><a href="https://www.bentley.com/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
    </div>

    <div class="comp-group rv">
      <h3>Groundwater &amp; hydro specialists &mdash; Hydro GeoScientist&rsquo;s lane</h3>
      <p class="gdesc">// domain rivals for the wells / hydrogeology product</p>
      <div class="comp"><div class="name">KISTERS (WISKI)<small>kisters.net</small></div><p class="steal"><b>Take:</b> the established groundwater data-management platform; conservative, data-heavy design.</p><div class="go"><a href="https://www.kisters.net/groundwater-data/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">Locus Technologies<small>locustec.com</small></div><p class="steal"><b>Take:</b> SaaS water-data management &amp; compliance &mdash; a clean but traditional enterprise feel.</p><div class="go"><a href="https://www.locustec.com/applications/water-data-management/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">Waterloo Hydrogeologic<small>waterloohydrogeologic.com</small></div><p class="steal"><b>Take:</b> long-standing modelling tools; strong domain authority, dated web presentation to leapfrog.</p><div class="go"><a href="https://www.waterloohydrogeologic.com/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">Aquaveo (GMS)<small>aquaveo.com</small></div><p class="steal"><b>Take:</b> groundwater modelling software &mdash; technical audience, function-over-form site.</p><div class="go"><a href="https://aquaveo.com/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
    </div>

    <div class="comp-group rv">
      <h3>Motion references &mdash; for the build</h3>
      <p class="gdesc">// craft libraries and tutorials to hand the front-end team</p>
      <div class="comp"><div class="name">Awwwards &mdash; GSAP<small>awwwards.com</small></div><p class="steal"><b>Take:</b> curated best-in-class GSAP sites for scroll and hero inspiration.</p><div class="go"><a href="https://www.awwwards.com/websites/gsap/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">Codrops &mdash; scroll-driven SVG maps<small>tympanus.net</small></div><p class="steal"><b>Take:</b> a lightweight, API-free technique for scroll-animated maps &mdash; directly applicable to the hero.</p><div class="go"><a href="https://tympanus.net/codrops/2026/05/21/creating-scroll-driven-svg-map-animations-with-gsap/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
      <div class="comp"><div class="name">GSAP<small>gsap.com</small></div><p class="steal"><b>Take:</b> the animation engine itself &mdash; docs, ScrollTrigger, and examples.</p><div class="go"><a href="https://gsap.com/" target="_blank" rel="noopener">visit &#8599;</a></div></div>
    </div>
  </div>
</section>

<!-- ROADMAP -->
<section class="band">
  <div class="wrap">
    <div class="sec-head rv"><span class="waypoint">08<small>ROADMAP</small></span>
      <div><p class="eyebrow">How to ship it</p><h2>Three phases, sequenced by impact</h2></div>
    </div>
    <p class="sec-intro rv">Estimates assume one front-end developer plus design direction. Each phase is independently shippable &mdash; value lands early.</p>

    <div class="phase rv">
      <div class="ph"><b>Phase 1</b><span>&#8776; 1&ndash;2 weeks</span></div>
      <div>
        <h3>Quick wins &mdash; motion &amp; polish on the current design</h3>
        <ul>
          <li>Add GSAP + Lenis; scroll-reveal every section with staggered timing</li>
          <li>Count-up the stat block; hover elevation + map-ping on all cards</li>
          <li>Headline entrance animations; smooth-scroll and refined section pacing</li>
        </ul>
        <div class="impact"><span>High impact</span><span class="e">Low effort</span></div>
      </div>
    </div>

    <div class="phase rv">
      <div class="ph"><b>Phase 2</b><span>&#8776; 2&ndash;4 weeks</span></div>
      <div>
        <h3>Identity system &mdash; type, colour &amp; cartographic language</h3>
        <ul>
          <li>Introduce the display + body type pairing across the site</li>
          <li>Roll out the terrain-derived palette and contour/grid/coordinate motifs</li>
          <li>Reframe product screenshots with device framing, parallax &amp; annotated hotspots</li>
          <li>Horizontal-scroll gallery for the six platform capabilities</li>
        </ul>
        <div class="impact"><span>High impact</span><span class="e">Medium effort</span></div>
      </div>
    </div>

    <div class="phase rv">
      <div class="ph"><b>Phase 3</b><span>&#8776; 3&ndash;6 weeks</span></div>
      <div>
        <h3>Signature &mdash; the living, interactive hero</h3>
        <ul>
          <li>Build the typed-prompt &rarr; animated-map hero moment</li>
          <li>Ship the &ldquo;Living Map&rdquo; centerpiece (interactive globe or agent-workflow animation)</li>
          <li>Optional: a live, embeddable mini-demo of Plato GIS in-page</li>
        </ul>
        <div class="impact"><span>Defining impact</span><span class="e">Higher effort</span></div>
      </div>
    </div>
  </div>
</section>

<!-- CLOSE -->
<section class="close">
  <div class="wrap rv">
    <p class="eyebrow" style="justify-content:center;display:flex">Recommendation</p>
    <h2>Keep the foundation. Give it a pulse.</h2>
    <p>The site already earns trust. The work ahead is to make it <em>feel</em> like the intelligent, moving product it sells &mdash; and to claim a cartographic identity none of the competitors above has taken. Start with Phase 1: it&rsquo;s a week of work that changes the entire first impression.</p>
    <a class="cta" href="https://spatialtechsolutions.com/" target="_blank" rel="noopener">Review the live site &#8599;</a>
  </div>
</section>

<footer>
  <div class="wrap">
    <span>SpatialTechSolutions &middot; UI/UX &amp; Motion Audit</span>
    <span>Findings measured live &middot; July 2026</span>
  </div>
</footer>`;
