/* All page copy lives here. Case study text comes from Haley_Cloyd_Case_Studies.docx;
   titles, dates and facts come from the 2026 resume. */

// ASSET_V (added by build.py) holds a short fingerprint per image, so a changed image gets a new URL and browsers fetch it fresh.
const IMG = (n) => `assets/img/${n}` + (typeof ASSET_V !== 'undefined' && ASSET_V[n] ? `?v=${ASSET_V[n]}` : '');

/* figure helpers ------------------------------------------------------- */
const fig = (src, cap, cls = '') =>
  `<figure class="fig ${cls}"><div class="fig-media"><img src="${IMG(src)}" alt="${cap.replace(/"/g, '&quot;')}" loading="lazy"></div><figcaption>${cap}</figcaption></figure>`;
const figPair = (a, b) => `<div class="fig-pair">${a}${b}</div>`;
const placeholder = (label, ratio = '16/9') =>
  `<figure class="fig"><div class="ph" style="aspect-ratio:${ratio}"><span class="ph-tag">Photo placeholder</span><span class="ph-label">${label}</span></div><figcaption>${label}</figcaption></figure>`;
const animFig = (html, cap) => `<figure class="fig"><div class="anim-fig">${html}</div><figcaption>${cap}</figcaption></figure>`;
const stats = (rows) =>
  `<div class="stats">${rows.map(([n, l]) => `<div class="stat"><span class="stat-n">${n}</span><span class="stat-l">${l}</span></div>`).join('')}</div>`;
const pull = (t) => `<blockquote class="pull">${t}</blockquote>`;

/* structure ------------------------------------------------------------ */
const CATEGORIES = {
  'product-design': {
    title: 'Product <em>Design</em>', plain: 'Product Design', band: 'plum',
    blurb: 'Enterprise and SaaS applications, the components inside them, and the research that shapes them.',
    groups: ['applications', 'component-design', 'ux-research'],
  },
  'web-design': {
    title: 'Web <em>Design</em>', plain: 'Web Design', band: 'olive',
    blurb: 'Ecommerce and marketing websites, from merged storefronts to a homebuilder site built around one clear next step.',
    groups: null,
  },
  branding: {
    title: 'Branding <em>&amp;</em> Graphic Design', plain: 'Branding & Graphic Design', band: 'mahogany',
    blurb: 'A logo and woven garment labels for a family-owned luxury menswear brand.',
    groups: null,
  },
};

const GROUPS = {
  applications: { title: 'Applications', cat: 'product-design', blurb: 'Whole products I own end to end: a SaaS platform for home builders and two internal Lowe’s merchandising tools.' },
  'component-design': { title: 'Component Design', cat: 'product-design', blurb: 'Custom components built to follow Lowe’s enterprise UI library, documented down to every state.' },
  'ux-research': { title: 'UX Research', cat: 'product-design', blurb: 'Personas, journey maps and a new way of working, built from interviews with the people doing the work.' },
};

/* case studies --------------------------------------------------------- */
const WORK = [
/* ===================================================== HOMEFINITI */
{
  id: 'homefiniti', cat: 'product-design', group: 'applications',
  title: 'Homefiniti App', client: 'Oneil Interactive', year: '2026',
  tags: ['SaaS', 'Redesign', 'Design system'],
  kicker: 'Redesigning Homefiniti, the SaaS platform behind hundreds of home builder websites, from its navigation and terminology to a new component-based interface',
  cover: { img: 'hf-overview.webp', pos: 'left top' },
  meta: [
    ['Role', 'Senior Product Designer, Oneil Interactive'],
    ['Team', 'A product lead, developers, project managers, an account manager, and leadership as reviewers'],
    ['Platform', 'Proprietary SaaS web application'],
    ['Users', 'Home builders’ marketing and sales teams, plus Oneil’s account managers, project managers, support staff, and front- and back-end developers'],
  ],
  body: `
<h2>Overview</h2>
<p>Homefiniti is Oneil Interactive’s proprietary SaaS platform for home builders. It runs hundreds of builder websites and sends their listings to Zillow, Realtor.com, Homes.com, and NewHomeSource. Builders use it to manage the communities, plans, and homes for sale on their sites, update website content, manage photos and files, and review leads. Oneil’s own staff use it to build and maintain content for clients.</p>
<p>I lead end-to-end product design for Homefiniti, and I redesigned the entire application: its navigation and information architecture, the names of its pages and features, and a component-based interface that replaces its ten-year-old admin theme. Engineers are now building the new designs. This case study walks through that work, using the navigation and overview page as the main examples.</p>

<h2>The challenge</h2>
<p>The dashboard’s interface came from an admin theme bought about ten years ago, with custom styling added over time by developers. The left navigation held about 25 sections in a flat list, roughly in the order features were built. The overview page was a set of independent panels with no clear priority: large stat tiles, quality scores, red alerts, release notes, and a social group promotion.</p>
<p>The people who use Homefiniti every day mostly skipped the overview page. They didn’t trust its numbers, couldn’t explain its scores, and found its alerts alarming but vague. Project managers skipped the page entirely when training clients.</p>
<p>Three constraints shaped the work. I couldn’t interview clients yet, so research started with the internal people who work with them daily. Development and back-end changes were out of scope unless decided otherwise. And developers add a new dashboard page every week or two, so the design had to work as a system, not a one-time mockup.</p>

<h2>Discovery</h2>
<p>The brief gave me a narrow starting point, so I began with dashboard usability and internal research. I interviewed leadership, developers, project managers, and an account manager, sat through dashboard training, audited the live dashboard, and asked the developers exactly how the stats and quality scores are calculated, since nobody on the client-facing side knew. I recorded everything in a discovery report, a glossary of terms, and a running record of decisions and open questions to review with stakeholders.</p>
<p>Several findings drove the design:</p>
<dl class="findings">
<dt>Clients live in the navigation and detail pages, not the overview.</dt><dd>They come in to edit listings, update website content, and manage media, and they click through the overview to get there. They get traffic and lead data from their own analytics and CRM tools.</dd>
<dt>The stats weren’t trusted.</dt><dd>A “conversion” means a unique request submitted by a lead, which isn’t what a builder means by the word. “Emails sent” was visible only to staff and counted every client’s email, so it didn’t change when you switched clients.</dd>
<dt>The scores measured completeness, not quality.</dt><dd>Each record is scored on whether fields are filled in, and a “20+ images recommended” message appeared in several sections even though the score counted images across the whole page. Without knowing how scores worked, project managers couldn’t explain them.</dd>
<dt>The alerts were intimidating and repetitive.</dt><dd>Every alert was red and said required information was missing without saying what or how to fix it. The same plans appeared again and again across separate alerts for each listing feed.</dd>
<dt>Staff-only and client items were mixed together.</dt><dd>When project managers shared their screens in trainings, clients asked what things were, and staff had no way to see exactly what a client sees.</dd>
<dt>Names were confusing.</dt><dd>Homefiniti has four kinds of records for people, and their names didn’t make clear which are staff and which are the builder’s customers. Even “the dashboard” meant different things to different people: the overview page to some, the whole platform to others.</dd>
</dl>

<h2>Design decisions</h2>
${fig('hf-overview.webp', 'The redesigned overview: navigation grouped by task, the new top bar, and cards for marketing stats, content action items, Content Readiness, and listing feeds. Client names and numbers are hidden.')}
<p><strong>Group the navigation by task, not by build order.</strong> I regrouped the long flat list into a handful of categories, opened the one most people use by default (communities and homes), and let users open as many groups as they like. The navigation scrolls on its own, and staff-only items sit at the bottom. When project managers share their screens, they can say that everything down there is just for staff.</p>
<p><strong>Fix the names.</strong> I renamed the three confusing people pages. Each new name says who the records are about.</p>
<div class="renames" role="table" aria-label="Renamed pages and features">
  <div class="rn-row rn-head" role="row"><span role="columnheader">Before</span><span role="columnheader">After</span></div>
  <div class="rn-row" role="row"><span role="cell"><s>Persons</s></span><span role="cell">Team Directory</span></div>
  <div class="rn-row" role="row"><span role="cell"><s>Users</s></span><span role="cell">User Logins</span></div>
  <div class="rn-row" role="row"><span role="cell"><s>Retail Users</s></span><span role="cell">Customer Accounts</span></div>
  <div class="rn-row" role="row"><span role="cell"><s>Quality Alerts</s></span><span role="cell">Content Action Items</span></div>
  <div class="rn-row" role="row"><span role="cell"><s>Content Quality</s></span><span role="cell">Content Readiness</span></div>
</div>
<p><strong>Put the tools staff and clients ask for in the top bar.</strong> The top bar holds the client and market switcher, a Preview Website button, Reset Site Cache, notifications, help, and the profile menu. Support and the user guide moved under help, where people look for them. I also added a view-as-client toggle for super admins, so staff can show clients exactly what they’ll see.</p>
${fig('hf-topbar.webp', 'The top bar, with the profile menu open. Super admins get the User View toggle to see the dashboard the way a client does.')}
<p><strong>Turn alerts into action items.</strong> The Quality Alerts panel became Content Action Items. Each item names the actual problem and how many records it affects, then explains what it means and how to fix it, with buttons that go as close to the fix as possible. Items are tagged by priority, can be expanded or collapsed, and can be cleared and reviewed later, because a builder who chooses not to send listings to a feed doesn’t need a permanent alarm.</p>
${fig('hf-actions.webp', 'Content Action Items. Each item says what failed, what it means for the builder, and how to fix it, with buttons that go straight to the records.')}
<p><strong>Explain every number or remove it.</strong> I renamed Content Quality to Content Readiness, because the score measures whether content is there, not how good it is. Info icons explain each term. I reorganized marketing stats into visitors, leads, and conversions split into contact forms and tours, and took the confusing Emails Sent stat off the page.</p>
${fig('hf-stats.webp', 'Marketing stats split into visitors, leads, contact forms, and tours, each with its change for the chosen date range. Below, Content Readiness by record type and the status of each listing feed.')}
<p><strong>Give color a consistent meaning.</strong> Status colors now signal only good, warning, and critical, and the old orange tiles are gone. The brand orange is reserved for brand moments, and primary actions use blue.</p>
<p><strong>Replace stacking pop-ups with toasts.</strong> Confirmation messages used to stack on the page and had to be closed one at a time. Now they appear in a consistent spot, close on their own when they’re only informational, and stay in the notifications menu. Errors and warnings stay until dismissed, and errors are announced right away to screen readers.</p>
${animFig(HFT_HTML, 'Toasts with sample copy. Success and Info close on their own; Warning and Error stay until the user closes them.')}

<h2>Building the component system</h2>
<p>The redesign needed components that designers and developers could share. I built a Figma library of design tokens and components: color and type styles, buttons in three sizes and variants with defined states, inputs (text fields, dropdowns, comboboxes, search, date pickers, and date range pickers) in three sizes and seven states, menus and popovers, and toasts.</p>
${fig('hf-buttons.webp', 'Buttons: primary, secondary, and tertiary, with and without icons, in three sizes and every state.', 'fig-scroll')}
${figPair(fig('hf-textfield.webp', 'Text field variants across sizes and states.'), fig('hf-daterange.webp', 'Date range picker variants across sizes and states.'))}
${figPair(fig('hf-checkbox.webp', 'Checkboxes, including indeterminate, across states.'), fig('hf-toggle.webp', 'Toggles across sizes and states.'))}
<p>I structured the library to match how the developers build components in code: one source of variables, spacing set by the parent container, and components that adapt to where they’re placed. Figma and code stay in sync in both directions, and I use Claude Code to bring components from the codebase into Figma, so the library follows the new styling the developers are rolling out instead of duplicating the old theme.</p>
${fig('hf-table.webp', 'The data table, assembled from header, cell, and row components plus a toolbar, bulk actions, and pagination.')}
${fig('hf-color.webp', 'Color styles. Status colors only mean good, warning, or critical, and the brand orange is saved for brand moments.', 'fig-scroll')}
${fig('hf-type.webp', 'The type scale, from display headings down to captions, buttons, and navigation.', 'fig-scroll')}
<p>To keep developer-built pages from drifting, I’m researching a lightweight rule for which new pages need design and which can follow documented patterns. Standard list pages with a filter bar, table, and pager follow written rules. Large or interactive pages come to design.</p>

<h2>What I left out of scope</h2>
<p>Several findings would need development or back-end work, so I recorded them for a scope decision instead of designing around them: breaking conversions out by type, keeping more than one year of analytics, reworking how scores are weighted, notifications that are per user, and remembering each user’s filters and sort order.</p>

<h2>Outcome</h2>
<p>Engineers are now building the redesigned application. I took it from discovery through wireframes, which the product lead and leadership reviewed, to high-fidelity designs and a component library that the developers are building from.</p>

<h2>Reflections</h2>
<p>A lot of Homefiniti’s confusion came down to naming. Renaming three pages and defining what a “conversion” means did more for clarity than any layout change. Talking to the developers early mattered too: once I knew how each stat and score was calculated, I could explain it on the page instead of asking users to trust it. And because the component library matches how the developers already write code, new pages stay consistent even when I’m not in the room.</p>
`},

/* ===================================================== CAPS */
{
  id: 'caps', cat: 'product-design', group: 'applications',
  title: 'Cluster and Assortment Planning Tool', client: 'Lowe’s', year: '2020–2022',
  tags: ['Enterprise', 'Workflows', 'Research'],
  kicker: 'Two years of design ownership of an internal planning tool for the people who decide what goes on the shelves of all 1,748 Lowe’s stores across the country',
  cover: { type: 'CAPS', sub: 'Lowe’s', logo: 'caps-logo.svg' },
  meta: [
    ['Role', 'Digital Product Designer (sole design owner: UX design, research, testing)'],
    ['Team', 'Two product managers, a UX architect'],
    ['Platform', 'Internal web application'],
    ['Users', 'Assortment Planners and Merchants'],
  ],
  body: `
<h2>Overview</h2>
<p>Assortment Planners decide which products belong in which stores at which times. CAPS is the internal suite they use to build, compare, and execute those strategies using store, product, and buyer data. I was the sole design owner on CAPS for about two years, delivering multiple features through repeated handoffs to engineering. This case study covers one of them, which gave planners a way to manage the growing number of working variations in their reviews and commit to a final plan.</p>
<p>CAPS is one of two core internal merchandising products I owned at Lowe’s, alongside the Pricing tool. Planners use it to make high-stakes decisions about what goes on shelves, working with large volumes of store and product data. Because I stayed on the product for about two years, I built lasting relationships with its users and could carry lessons from one release into the next. This case study is about organizing complex work.</p>

<h2>The problem</h2>
<p>Planners worked on several product line reviews at once. Within each, they built multiple versions of workbooks, clustering methods, and assortment plans. At the end of a review, they had to choose the clustering method and plan that best fit the merchant’s goals and maximized sales, then publish that choice as a single stocking plan that downstream teams acted on. The tool made it hard to organize these variations and move from many options to one decision.</p>

<h2>My role and constraints</h2>
<p>As the sole designer, I owned UX design, research, and testing, working with a UX architect and two product managers. We had one quarter to move from discovery to handoff, with no dedicated researcher or content strategist, so we ran research ourselves.</p>

<h2>Discovery</h2>
<p>Because I’d worked on CAPS for a long time, I already had relationships with its users and personas I’d built earlier. That meant I could skip the cold start and focus on the root of this particular problem.</p>
<figure class="fig-wide"><div style="background:#F3F3F1;border-radius:16px;padding:40px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px">${[['Assortment Planner', '#4F7FE0'], ['Merchant', '#2BA59A'], ['Planning Lead', '#7E9EE8']].map(([r, c]) => `<div style="background:#fff;border-radius:14px;padding:22px;display:flex;flex-direction:column;gap:14px;box-shadow:0 1px 2px rgba(16,24,40,.06),0 16px 30px -22px rgba(16,24,40,.3)"><div style="display:flex;gap:12px;align-items:center"><span style="width:44px;height:44px;border-radius:50%;background:${c};opacity:.9;flex:none"></span><span style="display:flex;flex-direction:column;gap:4px"><b style="font:600 15px/1.2 Inter,sans-serif;color:#1C2230">${r}</b><span style="display:block;width:90px;height:7px;border-radius:4px;background:#E2E4E8"></span></span></div>${['Goals', 'Frustrations', 'Tools'].map((h) => `<div style="display:flex;flex-direction:column;gap:7px"><span style="font:600 11px/1 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#6B7280">${h}</span><span style="display:block;height:7px;width:92%;border-radius:4px;background:#ECEDF0"></span><span style="display:block;height:7px;width:70%;border-radius:4px;background:#ECEDF0"></span></div>`).join('')}</div>`).join('')}</div><figcaption>CAPS personas I built earlier, which let this project skip the cold start. Details are left out because the personas are internal to Lowe’s.</figcaption></figure>
<p>I interviewed senior planners and planners one on one, using a script organized around three themes:</p>
<dl class="findings">
<dt>Managing variations.</dt><dd>How they handled multiple workbooks, methods, and plans across reviews, and whether they left CAPS to do it.</dd>
<dt>Choosing the final version.</dt><dd>How they decided which variation to commit to, and which high-level metrics mattered when comparing.</dd>
<dt>After publishing.</dt><dd>Whether they tracked what downstream teams did, and whether they still needed their alternatives.</dd>
</dl>
<p>My architect and I pooled our notes into an affinity map of pain points, opportunities, and open questions. After a few follow-ups, I built a current-state user flow that helped us understand the real workflow and align stakeholders on the problem.</p>
${figPair(fig('caps-affinity-map.webp', 'Affinity map of pain points, opportunities and open questions.'), fig('caps-user-flow.webp', 'Current-state user flow used to align stakeholders on the problem.'))}

<h2>Design</h2>
<p>With the pain points mapped, my architect and I held whiteboarding sessions, then worked through ideas with product managers and users. We studied how other internal merchandising tools and outside competitors solved similar problems. Two design moves came out of that work, with a third in support.</p>
<p><strong>Workbooks as the organizing unit.</strong> I reorganized planners’ projects into workbooks, each holding the many versions of plans a planner creates. Instead of scattered, loosely related versions, planners got one place per body of work and a clear way to see how their options related.</p>
<p><strong>End-to-end workflows with dedicated pages.</strong> I designed each stage of the process, from building variations to committing to a final plan and publishing it, as its own page. Planners always knew where they were in the process and what came next.</p>
<p><strong>Data tables built for planning work.</strong> Planners work with large volumes of store and product data, so I designed complex data tables to support dense, detailed analysis without losing the thread of the decision.</p>
<p>I produced low- and high-fidelity mockups and tested them with planners. Research findings led to adjustments before handoff.</p>

<h2>Outcome</h2>
<p>The work went through handoff to engineering, one of several handoffs over the time I owned CAPS. I can’t share the final screens because the product is proprietary.</p>

<h2>Reflections</h2>
<p>Two years with the same planners paid off here. I already had their trust and the personas I’d built earlier, so with no researcher and one quarter, I could go straight to the problem. A focused interview script and a shared affinity map were enough to find it, and mapping how planners actually worked gave stakeholders one picture to agree on before we talked about solutions.</p>
`},

/* ===================================================== PRICING */
{
  id: 'pricing-tool', cat: 'product-design', group: 'applications',
  title: 'Pricing Tool', client: 'Lowe’s', year: '2022–2024',
  tags: ['Enterprise', 'Workflows', 'Data tables'],
  kicker: 'Two years of designing approval and exception workflows for high-volume price changes',
  cover: { type: 'Pricing', sub: 'Lowe’s' },
  meta: [
    ['Role', 'Digital Product Designer (sole design owner for two years)'],
    ['Team', 'UX architect, product managers, engineering teams'],
    ['Platform', 'Internal web application'],
    ['Users', 'Pricing analysts'],
  ],
  body: `
<h2>Overview</h2>
<p>The Pricing tool is an internal application where analysts submit large batches of price changes, resolve problems the system finds, and run price tests. I took over design while the product was new and was its sole design owner for two years, through multiple phases and expansions. When the original design team moved on, I became the continuity for the product, carrying its design decisions forward and bringing a new UX architect up to speed. This case study covers the workflows at its center: how a submission moves from upload to approval, what happens when it’s rejected or needs an override, and how the notification system brings analysts back at the right moments.</p>
<p>The Pricing tool is one of two core internal merchandising products I owned at Lowe’s, alongside CAPS. Analysts rely on it for high-stakes decisions about what products cost, in a data-heavy application where price changes move in volume. Staying on the product for two years let me see which design decisions held up and improve them release over release. This case study is about designing workflows for when things go wrong.</p>

<h2>The problem</h2>
<p>Price changes moved in volume, and plenty could go wrong with a batch: items rejected, files on hold, submissions over a limit, price zones in conflict. Analysts needed to see what happened to each submission, understand why, and act on it without losing time or trust in the system. Every outcome needed a clear state, a clear explanation, and a clear next step.</p>
${PT_FIGS.figure(PT_FIGS.lifecycle(), 'How a submission moves from upload to approval, and the outcomes that needed their own design. Rebuilt for this case study with made-up data; the real screens are proprietary.')}

<h2>My role</h2>
<p>I owned the design of the workflows, notification system, data tables, and component specifications, working with a UX architect, product managers, and engineers. As the sole design owner after the original designers left, the product’s history, and the reasoning behind its patterns, lived with me.</p>

<h2>The workflow: designing for what goes wrong</h2>
<p>Most of the design effort went into the unhappy path. The dashboard alone covers rejected, on-hold, over-limit, zero-change, and multi-reason rejection states, each with its own detail view.</p>
<div class="state-strip" aria-label="Submission states designed for the dashboard">
  <span>Rejected</span><span>On hold</span><span>Over limit</span><span>Zero change</span><span>Multi-reason rejection</span>
</div>
<p><strong>Explain every rejection.</strong> Rejections show their reasons in context, including cases with multiple reasons, with dialogs for entering and reviewing the reason behind a decision.</p>
${PT_FIGS.figure(PT_FIGS.dashboard(), 'The submissions dashboard with a multi-reason rejection open. Each reason says how many items it affects and what to do about it, so analysts can fix the 61 rejected items without redoing the 357 that went through.')}
<p><strong>Make overrides deliberate.</strong> Where analysts could override a result, I designed explicit selection and confirmation steps so a high-stakes action was never one accidental click.</p>
${PT_FIGS.figure(PT_FIGS.override(), 'Overriding exceptions: analysts pick the items, give a required reason, and confirm a button that names the count.')}
<p><strong>Show progress honestly.</strong> Uploads and processing aren’t instant, so I designed progress and processing states that let analysts know the system was working.</p>
${PT_FIGS.figure(PT_FIGS.progress(), 'Upload and processing states. Analysts can see which step a batch is on and leave the page, and a notification brings them back when it’s ready.')}
<p><strong>Carry the same logic into approvals.</strong> For price tests, I designed the full life of a test: creating it, watching it process, reviewing it, and approving or denying it with a confirmation step before it completed.</p>
${PT_FIGS.figure(PT_FIGS.priceTest(), 'A price test in review. The confirmation spells out what approving will change and when, before anything goes live.')}

<h2>Notifications: connecting the states</h2>
<p>Because processing happens in the background, analysts can’t watch every submission. I designed a notification panel to bring them back at the right moments, with a dedicated file-processing error workflow and calls to action that took analysts straight to the next step. The panel has <a href="#notification-panel">its own case study</a>.</p>

<h2>Supporting components</h2>
<p>The workflows relied on data tables built for scanning and acting on large lists, and a <a href="#date-range-picker">date range picker with presets</a>, which has its own case study. Every Lowe’s internal product started from the enterprise UI library maintained by the Design Council, where I represented the merchandising product designers. When the Pricing tool needed something the library didn’t cover, I designed a custom component that followed the library’s rules and documented it in a specification library so engineers built it consistently.</p>

<h2>Outcome</h2>
<p>I handed off the workflows, notification system, and components to engineering, then extended them over later phases, including a Canada variant. I can’t share the final screens because the product is proprietary.</p>

<h2>Reflections</h2>
<p>In a workflow tool, the success state is one screen. The rejected, held, and failed states are most of the product, and they’re where analysts decide whether to trust it. Staying on the Pricing tool for two years let me see which patterns held up and fix the ones that didn’t, release after release. Writing specs for every component was a big part of that, because it kept engineering building the same thing the same way as the product grew.</p>
`},

/* ===================================================== NOTIFICATION PANEL */
{
  id: 'notification-panel', cat: 'product-design', group: 'component-design',
  title: 'Notification Panel', client: 'Lowe’s', year: '2022\u20132024',
  tags: ['Component', 'States', 'Prototyping'],
  kicker: 'Designing a notification panel and file-processing workflow that brings analysts back at the right moments',
  cover: { type: 'Notify', sub: 'Lowe’s' },
  meta: [
    ['Role', 'Digital Product Designer'],
    ['Team', 'UX designers on the Merchandise Execution Team, product managers, engineers'],
    ['Platform', 'Internal web application'],
    ['Users', 'Pricing analysts'],
  ],
  body: `
<h2>Overview</h2>
<p>In the Pricing tool, an internal Lowe’s application I owned design for over two years, uploads and processing happen in the background. Analysts can’t sit and watch every file, so I designed a notification panel to tell them what is happening and bring them back when something needs their attention. It’s a custom component, built to follow Lowe’s enterprise UI library. This case study covers the panel, its states, and the file-processing workflow it carries.</p>

<h2>The challenge</h2>
<p>Background work created a trust problem. If analysts couldn’t tell whether a file was still processing, finished, or failed, they kept checking, or they missed something that needed action. Each notification had to say what happened, how recent it was, and what to do next, and the panel had to stay useful as notifications piled up.</p>

<div class="demo-block">
  <div class="demo-copy">
    <p class="eyebrow">Try it</p>
    <p>A working sketch of the panel’s states, rebuilt in the style of the original component. The Lowe’s screens are proprietary, so this shows the behavior, not the product. Retry the failed export, wait for the file to finish, then mark items read or dismiss them all to reach the empty state.</p>
  </div>
  <div id="notif-demo" class="notif-demo"></div>
</div>

<h2>Design decisions</h2>
<p><strong>A panel organized by recency and read status.</strong> Notifications are grouped under headings like Today and Yesterday, then by date. Unread items are marked and counted, an All view shows everything, and each notification can be marked as read or unread, or dismissed. The panel also offers mark all as read and mark all as unread.</p>
<p><strong>Show progress honestly.</strong> A processing notification shows a progress bar with a percentage and an estimate of the time left, so analysts know the system is working and roughly how long it will take.</p>
<p><strong>Give every outcome a next step.</strong> A complete notification says a file is ready to download and offers a button to do it. An error notification says what failed and offers a retry. Clicking retry starts a new processing state with its own message, so the analyst sees that the retry has begun.</p>
<p><strong>A dedicated workflow for processing errors.</strong> I designed the whole file-processing path as a set of connected states: file processing, processing error, retry, retry success, and separate states for export processing and download processing. Each state has its own wording and call to action.</p>
<div class="flow" aria-label="File-processing states">
  <span class="flow-step">File processing</span><span class="flow-arrow" aria-hidden="true"></span>
  <span class="flow-step is-err">Processing error</span><span class="flow-arrow" aria-hidden="true"></span>
  <span class="flow-step">Retry</span><span class="flow-arrow" aria-hidden="true"></span>
  <span class="flow-step is-ok">Retry success</span>
</div>
<p><strong>Calls to action with their own states.</strong> The buttons in notifications have available, hover, and complete states. After an action finishes, the notification updates to say so, for example that a secondary action completed with a link to view details. I prototyped both primary and secondary actions.</p>
<p><strong>Plan for the edges.</strong> The panel has an empty state, “No notifications to display,” and tells users that notifications are stored for up to 30 days, so analysts know why older items disappear. Hover states, a menu for each notification, and a standard panel layout keep it consistent with the rest of the application.</p>

<h2>Process</h2>
<p>I explored several layouts and notification styles before settling on the final designs, then built clickable prototypes: a general prototype for opening and reading notifications, and a separate one for the calls to action. I tested the panel and its actions with analysts before handoff.</p>

<h2>Outcome</h2>
<p>I handed off the notification panel and file-processing workflow to engineering, then extended them over later phases, including a Canada variant. I can’t share the final screens because the product is proprietary.</p>

<h2>Reflections</h2>
<p>The shift that made this work was treating each notification as a state rather than a message: processing, complete, or failed, each with its own wording, progress, and next step. I also designed for a full panel and an empty one, not just the first notification. Testing the action buttons with analysts showed whether the panel actually brought them back to the next step.</p>
`},

/* ===================================================== DATE RANGE PICKER */
{
  id: 'date-range-picker', cat: 'product-design', group: 'component-design',
  title: 'Date Range Picker', client: 'Lowe’s', year: '2022\u20132024',
  tags: ['Component', 'Specs', 'Interaction'],
  kicker: 'Designing a date range picker with presets so analysts can set a single day or a long range in a few clicks',
  cover: { type: 'Dates', sub: 'Lowe’s' },
  meta: [
    ['Role', 'Digital Product Designer'],
    ['Team', 'UX designers on the Merchandise Execution Team, product managers, engineers'],
    ['Platform', 'Internal web application'],
    ['Users', 'Pricing analysts'],
  ],
  body: `
<h2>Overview</h2>
<p>The Pricing tool is an internal Lowe’s application I owned design for over two years. Analysts there work against dates constantly, so I designed a date range picker that handles everything from one day to several weeks. It pairs a calendar with presets for the most common choices. Like the notification panel, it’s a custom component built to follow Lowe’s enterprise UI library, and I documented every state so engineers could build it consistently.</p>

<h2>The challenge</h2>
<p>A date range picker has to do several jobs at once. It has to let a user pick a single day or a range, show clearly what has been selected, and make common choices like “next week” a single click. It also has to behave predictably across every state, from hover to selection, because a mistake in a date can mean a mistake in a price change.</p>

<div class="demo-block">
  <div class="demo-copy">
    <p class="eyebrow">Try it</p>
    <p>A working sketch of the picker’s behavior, rebuilt in the style of the original component. Choose a preset, or click two days on the calendar and watch Custom select itself. Weeks start on Sunday.</p>
  </div>
  <div id="drp-demo" class="drp-demo"></div>
</div>

<h2>Design decisions</h2>
<p><strong>Presets for common cases, with a custom option.</strong> The picker offers Today, Tomorrow, Last Week, Current Week, Next Week, and Custom. Choosing a preset sets the dates for you. For example, Next Week selects all seven days in one click, and Tomorrow selects a single day.</p>
<p><strong>Custom selects itself.</strong> When a user picks a single date on the calendar, the Custom preset is selected automatically, so the presets always reflect what is actually chosen.</p>
<p><strong>Say what is selected.</strong> The picker shows the selection as a count of days, from 0 Days Selected through 1 Day, 7 Days, and 21 Days, alongside the start and end dates. Users can confirm the size of a range at a glance.</p>
<p><strong>Design every state.</strong> I designed the default and focused states, plus hover and click for the start date, the end date, and each preset. Hovering shows what a click would do before the user commits.</p>
<p><strong>Fast navigation through time.</strong> Users can move month by month, jump to a month grid, or open a year view covering 2016 through 2035, so reaching a date far from today doesn’t take dozens of clicks.</p>
<p><strong>Settle the small questions.</strong> I explored longer preset lists, including Yesterday, Last Month, and Next Month, against a shorter set and chose the shorter one for the final design. I also resolved what “Current Week” means by deciding that weeks start on Sunday, and I wrote the answer on the design board so engineering wouldn’t have to guess.</p>

<h2>Specifications</h2>
<p>I documented the component in a specification library: the sizes, borders, text styles, and colors for each kind of date cell, including the current date, default dates, and selected dates, plus the behavior of each state. This is how engineers built the same picker everywhere it appeared.</p>

<h2>Outcome</h2>
<p>I handed off the date range picker to engineering with full specifications, and engineers built it into the Pricing tool. I can’t share the final screens because the product is proprietary.</p>

<h2>Reflections</h2>
<p>Most of the work on this component was small decisions, like which day a week starts on and when Custom turns on. Each one, left for engineering to guess, would have become a bug or an inconsistency. That’s why I documented every state.</p>
`},

/* ===================================================== PERSONAS */
{
  id: 'personas-journey-maps', cat: 'product-design', group: 'ux-research',
  title: 'Personas & Journey Maps', client: 'Oneil Interactive', year: '2026',
  tags: ['Research', 'Synthesis', 'Personas'],
  kicker: 'Turning what our teams knew and what the industry shows into six buyer personas and journey maps that sales and design could both use',
  cover: { type: 'Personas', sub: 'Oneil' },
  meta: [
    ['Role', 'Senior Product Designer, Oneil Interactive (research, synthesis, design)'],
    ['Deliverables', 'Six personas and six journey maps'],
    ['Used by', 'Sales, account and project managers, designers'],
  ],
  body: `
<h2>Overview</h2>
<p>Oneil Interactive designs conversion-focused websites for home builders. I created a set of personas and customer journey maps for the industry. They cover five types of home buyer (first-time, move-up, military and remote, build-on-your-lot, and empty-nester) and the realtor who often shapes the decision. Sales uses them in client discovery kickoffs, and designers use them to guide UX decisions on client websites.</p>

<h2>The problem</h2>
<p>Buyers reach a builder’s website at very different moments. A first-time buyer wonders what she can afford. A soldier with orders to relocate in 90 days needs a home fast. A landowner wants to know whether anyone will build on his lot. A realtor wants to know whether the builder is easy to work with.</p>
<p>Without a shared picture of these people, every kickoff started from scratch, and design decisions leaned on assumptions about who the website was for. The team needed one reference that sales and designers could both pick up and use.</p>

<h2>Discovery</h2>
<p>I interviewed the roles closest to builder clients and their buyers, including project managers and account managers, to learn who the buyers are, what slows them down, and what builders struggle to communicate. I combined those conversations with industry research on how people buy homes. I then took the drafts through revision rounds with the appropriate leaders to confirm the content before it was put to use.</p>

<h2>The personas</h2>
<p>Each persona is a one-page card covering profile, income and price range, goals, concerns, and decision drivers. Three more sections tell a builder what to do next: an urgency profile, the levers a builder can pull, and an opportunity statement. The six personas are:</p>
<div class="personas">
  <article class="persona" style="--pc:#3366E0"><p class="persona-type">First-time buyer</p><h3>Sydney Waters</h3><p class="persona-who">27 · Marketing coordinator · Renting in Cincinnati</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
  <article class="persona" style="--pc:#7E9EE8"><p class="persona-type">Move-up buyer</p><h3>Alex Malik</h3><p class="persona-who">38 · Project manager · Cambridge, MA</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
  <article class="persona" style="--pc:#2BA59A"><p class="persona-type">Military &amp; remote buyer</p><h3>Marcus Rivera</h3><p class="persona-who">34 · Army staff sergeant · Fort Campbell to Colorado Springs</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
  <article class="persona" style="--pc:#4F7FE0"><p class="persona-type">Build-on-your-lot buyer</p><h3>Dale Hutchins</h3><p class="persona-who">47 · Electrician &amp; business owner · Rural Tennessee</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
  <article class="persona" style="--pc:#5BB8AE"><p class="persona-type">Realtor</p><h3>Michelle Clark</h3><p class="persona-who">42 · Licensed agent · Sedona, AZ</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
  <article class="persona" style="--pc:#1F4FB8"><p class="persona-type">Empty-nesters</p><h3>Carol &amp; Jim Hensley</h3><p class="persona-who">Retired · Nashville, TN</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
</div>

<h2>The journey maps</h2>
<p>Every persona has a journey map built on the same structure, so a designer can compare them side by side. Each map runs across six stages: awareness, consideration, research, decision, purchase, and post-purchase. At every stage, the map shows customer actions, thoughts and questions, emotional state, brand touchpoints, pain points, and opportunities. Each persona has its own color across card and map, so they stay distinct side by side.</p>
<div class="journey" aria-label="Journey map structure">
  <div class="journey-grid">
    <span class="j-corner"></span>
    <span class="j-stage">Awareness</span><span class="j-stage">Consideration</span><span class="j-stage">Research</span><span class="j-stage">Decision</span><span class="j-stage">Purchase</span><span class="j-stage">Post-purchase</span>
    <span class="j-row">Customer actions</span><i></i><i></i><i></i><i></i><i></i><i></i>
    <span class="j-row">Thoughts &amp; questions</span><i></i><i></i><i></i><i></i><i></i><i></i>
    <span class="j-row">Emotional state</span><i class="j-emo" style="grid-column: span 6"><svg viewBox="0 0 600 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 C 60 18, 110 18, 150 26 S 230 58, 260 56 S 330 46, 350 58 S 420 30, 450 22 S 560 14, 600 14" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><span class="j-emo-l" style="left:41%">overwhelmed, uncertain</span><span class="j-emo-l" style="left:58%">anxious</span><span class="j-emo-l" style="left:84%">recovers</span></i>
    <span class="j-row">Touchpoints</span><i></i><i></i><i></i><i></i><i></i><i></i>
    <span class="j-row">Pain points</span><i></i><i></i><i></i><i></i><i></i><i></i>
    <span class="j-row">Opportunities</span><i></i><i></i><i></i><i></i><i></i><i></i>
  </div>
  <p class="j-cap">The shared structure of every map, with Sydney’s emotional curve: it dips through research and decision, then recovers.</p>
</div>

<h2>Design decisions</h2>
<p><strong>Personas built to be acted on.</strong> Urgency profiles and levers turn each card from a description into a brief. Urgency ranges from Marcus’s fixed deadline to Sydney’s no-rush, so what a website should do differs for each.</p>
<p><strong>One structure for every map.</strong> The same six stages and rows make very different journeys comparable and easy to scan in a kickoff.</p>
<p><strong>Emotion as its own layer.</strong> Each map includes an emotional curve with named feelings at every stage. Sydney’s dips through research (overwhelmed, uncertain) and decision (anxious), then recovers. Those dips mark where financing education and low-pressure guidance matter most.</p>
<p><strong>Pain points paired with opportunities.</strong> Each stage’s pain points sit above matching opportunities, so the maps point toward design work. For Dale, “program not clearly advertised” sits beside a dedicated landing page and a “Does this work for my lot?” call to action.</p>
<p><strong>A persona for the realtor.</strong> Michelle isn’t a buyer, but her recommendation shapes where buyers go, so she gets her own map covering registration, commission clarity, and communication.</p>

<h2>Patterns across the maps</h2>
<p>Reading the six maps together surfaced problems that repeat. Pricing that feels incomplete, with base price versus all-in cost, troubles first-time, move-up, build-on-your-lot, and empty-nester buyers. Financing is confusing for first-time buyers, landowners weighing construction loans, and military buyers who need VA loan expertise. And five of the six maps list weak follow-up or slow warranty support after closing as a pain point.</p>

<h2>Outcome</h2>
<p>Sales uses the maps in client discovery kickoffs, giving the team a shared picture of the buyer before design begins. Designers use the personas and maps to guide UX decisions on client websites, so choices about pricing, financing content, and post-close communication start from a buyer’s needs rather than assumptions.</p>

<h2>Reflections</h2>
<p>The personas became useful once they told someone what to do. Adding urgency, levers, and opportunities turned each card into a brief that a salesperson or designer could act on. The revision rounds with leaders mattered as much as the interviews, and using one structure for every map is what made six very different journeys comparable.</p>
`},

/* ===================================================== FIGMA WAY OF WORKING */
{
  id: 'figma-way-of-working', cat: 'product-design', group: 'ux-research',
  title: 'Figma Migration & Design Workflow', client: 'Oneil Interactive', year: '2026',
  tags: ['Process', 'Research', 'Training'],
  kicker: 'Moving an agency from Adobe XD to Figma by designing how designers, account managers, project managers, and developers work together',
  cover: { type: 'Process', sub: 'Oneil' },
  meta: [
    ['Role', 'Senior Product Designer, Oneil Interactive'],
    ['Scope', 'Company-wide process and tooling'],
    ['Audience', 'Designers, account and project managers, developers'],
  ],
  body: `
<h2>Overview</h2>
<p>Oneil Interactive hired me to move the company from Adobe XD to Figma. The tool switch was the smaller part of the job. I researched best practices, learned how each role worked, and designed a single way of working that fit the company and followed industry standards. I made the decisions and wrote the guide that made them usable.</p>
${stats([['30+', 'people trained across roles'], ['22', 'steps, each with a clear owner'], ['4', 'phases from design to handoff']])}

<h2>The challenge</h2>
<p>Designers, account and project managers, clients, and developers all touch a design, and each needed something different from it. Designers needed structure, account and project managers needed to review and share safely, developers needed approved specs, and clients needed a clean view with no unfinished work. A tool change that ignored those differences would just move the same friction into a new product.</p>

<h2>Discovery</h2>
<p>I met with every role to learn how they worked with each other, what they were trying to achieve, and where things went wrong. I combined what I heard with industry best practices to define a process that fit Oneil.</p>

<h2>Design decisions</h2>
<p><strong>One process, four phases.</strong> Design, internal review, client review, and developer handoff, with a clear owner for each of 22 steps, so nobody had to guess who acts next.</p>
${fig('figma-swimlane.webp', 'The process at a glance: four phases, four roles and 22 steps, each with one owner. Client feedback loops back to step 7 until the design is approved.', 'fig-wide')}
<ol class="phases">
  <li><span class="ph-n">Phase 1</span><span class="ph-t">Design</span></li>
  <li><span class="ph-n">Phase 2</span><span class="ph-t">Internal review</span></li>
  <li><span class="ph-n">Phase 3</span><span class="ph-t">Client review</span></li>
  <li><span class="ph-n">Phase 4</span><span class="ph-t">Developer handoff</span></li>
</ol>
<p><strong>Two files per client, one for the team and one for the client.</strong> The working file stays internal, and clients only see a separate review file, so they never encounter raw work or internal comments.</p>
<p><strong>Preserve decision history.</strong> Designers address comments but don’t resolve them, so the record of why decisions were made stays intact.</p>
<p><strong>Version by duplicating pages.</strong> Figma’s built-in version history was hard for designers to navigate, so each batch gets its own page with consistent naming. This keeps context visible and protects the team if a client later questions what was approved.</p>
<p><strong>Don’t force everything through Figma.</strong> I wrote a decision guide separating changes that need design from changes a developer can make directly, such as small visual tweaks or copy updates.</p>
<p><strong>Don’t convert the old XD files.</strong> Existing client sites are imported from the live site, and active XD projects continue until a natural break, with higher-priority work migrating sooner.</p>
<p><strong>Make adoption cheap.</strong> Account and project managers use free view seats, and each role gets its own quick-reference page and training track, so no one has to read the whole guide.</p>

<h2>Rollout</h2>
<p>I created a template project so every new client starts from the same structure, standardized page setup and naming, and chose a small set of plugins and wireframing kits to support the workflow.</p>
${fig('figma-guide.webp', 'The Figma Way of Working guide, with a quick reference for each role.', 'fig-wide')}

<h2>Outcome</h2>
<p>The workflow, templates, and documentation are now used by the entire team. I trained 30+ people across roles, using role-specific instructions so each person learned only what their job needed.</p>

<h2>Reflections</h2>
<p>The tool was the easy part. The migration worked because I designed it around how each role actually works, tied every convention to a problem someone described, and gave each role its own starting point so no one had to read the whole guide.</p>
`},

/* ===================================================== HHHUNT HOMES */
{
  id: 'hhhunt', cat: 'web-design', group: null,
  title: 'HHHunt Homes', client: 'Oneil Interactive', year: '2026',
  tags: ['Website', 'Homebuilder', 'Homefiniti'],
  kicker: 'Redesigning a regional homebuilder’s website so every page leads buyers to one clear next step',
  cover: { img: 'hh/home.webp' },
  meta: [
    ['Role', 'Senior Product Designer, Oneil Interactive'],
    ['Team', 'A project manager, developers, and HHHunt’s marketing team'],
    ['Platform', 'Marketing website on Homefiniti'],
    ['Status', 'Designs approved, in development'],
  ],
  body: `
<h2>Overview</h2>
<p>HHHunt Homes builds single-family homes, townhomes, and condominiums across Virginia and North Carolina. Their website was nearly ten years old and hard for their team to update. As a client of Oneil Interactive, HHHunt is moving its site to Homefiniti, and I designed the new site from discovery through high-fidelity page designs. Engineers are building it now.</p>

<h2>The challenge</h2>
<p>The old site had been patched for years. Quick fixes like a sticky navigation bar and a text option helped, but the team needed a rebuild.</p>
<p>Buyers had other problems too. There were too many steps and too many competing buttons between interest and an appointment. Pricing and move-in dates weren’t clear. Interactive floor plans were hard to use. And the brand felt more corporate than the warm, established builder HHHunt wanted to be.</p>

<h2>Discovery</h2>
<p>I worked from the kickoff meetings, HHHunt’s discovery workbook, and a visual A/B quiz where their team chose between design directions. A few answers shaped everything:</p>
<ul>
<li><strong>Homes first.</strong> Asked what a visitor should do first on the homepage, HHHunt picked “View available homes,” not “Contact sales.”</li>
<li><strong>A faster path.</strong> Their #1 wish was a simpler, faster path from interest to an appointment.</li>
<li><strong>Warm, not corporate.</strong> They wanted warm, modern, trustworthy, and refined, with big photography, and nothing that looked like a national production builder.</li>
<li><strong>Photography over brand colors.</strong> They called their own blue and gold harsh and wanted photography to lead, with a softer tan.</li>
<li><strong>Calm community pages.</strong> Community pages had to be easy to scan, with less text and no clutter.</li>
</ul>

<h2>Design decisions</h2>
<p><strong>One clear next step on every page.</strong> I mapped each page template to what the buyer is thinking on that page, then gave it one primary action and only one or two lower-commitment options. The homepage leads to available homes, a community page to that community’s homes, and a home’s page to scheduling a tour. Texting stays one click away everywhere.</p>
${fig('hh/community.webp', 'A community page: key facts in one row, the New Home Advisor beside the description, and Schedule a Tour pinned in the section bar.', 'fig-scroll')}
<p><strong>Start with two questions.</strong> Instead of a contact form, the homepage asks when the buyer wants to move and where. Each answer narrows the homes they see next, so the first click is a choice, not a commitment.</p>
<p><strong>Search that finishes your sentence.</strong> Search sits in the header on every page and suggests markets, communities, and floor plans as you type. List pages pair filters for location, price, size, home type, and status with a map.</p>
<figure class="fig hh-fig"><div class="hh-anim dz" style="aspect-ratio:820/520"><div class="dz-in" data-w="820" style="width:820px;height:520px"><div class="hh-srch" style="height: 520px; border-radius: 14px; overflow: hidden; background: #EAE6E0; display: flex; justify-content: center; padding-top: 64px; box-sizing: border-box;">
      <div style="width: 560px; font-family: 'Instrument Sans', Inter, sans-serif; color: #1F2A37;">
        <div style="height: 56px; border: 1.5px solid #1F2A37; border-radius: 12px; background: #FFFFFF; display: flex; align-items: center; padding: 0 18px; gap: 12px; font-size: 18px;">
          <span class="hh-ty" style="display: flex; align-items: center;"><b class="hh-t1" style="font-weight: 400;">W</b><b class="hh-t2" style="font-weight: 400;">i</b><b class="hh-t3" style="font-weight: 400;">l</b><i class="hh-caret" style="width: 1.5px; height: 22px; background: #1F2A37; margin-left: 2px;"></i></span>
          <span class="hh-ph" style="color: #8A8F96;">Search communities, plans and cities</span>
          <svg style="margin-left: auto;" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F2A37" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>
        </div>
        <div class="hh-dd" style="margin-top: 10px; background: #FFFFFF; border-radius: 12px; box-shadow: 0 14px 40px rgba(31,42,55,0.14); padding: 10px 0; font-size: 16px;">
          <div class="hh-r hh-r1" style="padding: 8px 20px 4px; font-size: 11px; letter-spacing: 0.14em; color: #6B6B6B;">MARKETS</div>
          <div class="hh-r hh-r2 hh-hl1" style="padding: 10px 20px;"><b>Wil</b>mington, NC</div>
          <div class="hh-r hh-r3" style="padding: 12px 20px 4px; font-size: 11px; letter-spacing: 0.14em; color: #6B6B6B;">COMMUNITIES</div>
          <div class="hh-r hh-r4 hh-hl2" style="padding: 10px 20px; display: flex; justify-content: space-between;"><span>Fawn Valley</span><span style="color: #6B6B6B; font-size: 14px;"><b>Wil</b>mington, NC</span></div>
          <div class="hh-r hh-r5 hh-hl3" style="padding: 10px 20px; display: flex; justify-content: space-between;"><span>McQuillan Pines</span><span style="color: #6B6B6B; font-size: 14px;"><b>Wil</b>mington, NC</span></div>
          <div class="hh-r hh-r6" style="padding: 12px 20px 4px; font-size: 11px; letter-spacing: 0.14em; color: #6B6B6B;">FLOOR PLANS</div>
          <div class="hh-r hh-r7" style="padding: 10px 20px; display: flex; justify-content: space-between;"><span>Grayson, Buckley, Brook</span><span style="color: #6B6B6B; font-size: 14px;">Fawn Valley</span></div>
        </div>
      </div>
    </div></div></div><figcaption>Search suggests markets, communities and floor plans as you type, grouped by type.</figcaption></figure>
<p><strong>Tell the community’s story without a wall of text.</strong> HHHunt said community stories felt like too much text. The new pages show it instead, with short area highlights and photos grouped by category.</p>
<figure class="fig hh-fig"><div class="hh-anim dz" style="aspect-ratio:1600/1055;background:#F6F5F1;border-radius:var(--radius)"><div class="dz-in" data-w="1600" style="position:relative;width:1600px;height:1055px"><img src="${IMG('hh/area-head.webp')}" alt="Life in Wilmington has a lot to offer" style="position: absolute; left: 120px; top: 100px; width: 1360px; height: 140px;"><img src="${IMG('hh/area-left.png')}" alt="" style="position: absolute; left: 68px; top: 417px; width: 32px; height: 20px;"><img src="${IMG('hh/area-right.png')}" alt="" style="position: absolute; left: 1500px; top: 417px; width: 32px; height: 20px;"><div style="position: absolute; left: 140px; top: 271px; width: 1320px; height: 729px; overflow: hidden;"><div class="hh-car" style="display: flex; gap: 24px;"><img src="${IMG('hh/area-card1.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card2.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card3.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card4.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card1.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card2.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card3.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card4.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"></div></div></div></div><figcaption>Area highlights by category. The cards slide sideways, one at a time.</figcaption></figure>
<p><strong>Details that open in place.</strong> Longer content sits in accordions so pages stay calm. Only one item opens at a time and takes the whole panel, and the section keeps its height so the page never jumps.</p>
<figure class="fig hh-fig"><div class="hh-anim dz" style="aspect-ratio:1600/679;background:#ECE7E1;border-radius:var(--radius)"><div class="dz-in" data-w="1600" style="position:relative;width:1600px;height:679px"><img src="${IMG('hh/values-photo.webp')}" alt="A family carrying boxes into their new home" style="position: absolute; left: 0; top: 0; width: 679px; height: 679px; object-fit: cover;"><div style="position: absolute; left: 679px; top: 0; width: 921px; height: 679px; background: #ECE7E1;"><img src="${IMG('hh/values-head.webp')}" alt="A brand you can trust" style="position: absolute; left: 109px; top: 134px; width: 450px; height: 98px;"><div style="position: absolute; left: 109px; top: 276px; width: 703px; height: 241px; overflow: hidden;"><div class="hh-ar hh-ar1" style="overflow: hidden;"><div style="position: relative; height: 32px;"><img src="${IMG('hh/values-t1.webp')}" alt="Employee centered" style="display: block; width: 641px; height: 32px;"><span style="position: absolute; right: 6px; top: 6px; width: 20px; height: 20px;"><i style="position: absolute; left: 0; top: 9.25px; width: 20px; height: 1.5px; background: #1A1A1A;"></i><i class="hh-av hh-av1" style="position: absolute; left: 9.25px; top: 0; width: 1.5px; height: 20px; background: #1A1A1A;"></i></span></div><div class="hh-ab hh-ab1" style="overflow: hidden;"><p style="margin: 0; padding-top: 20px; max-width: 600px; font-family: 'Instrument Sans', Inter, sans-serif; font-size: 18px; line-height: 30px; color: #1A1A1A;">A culture of respect and trust that inspires and empowers every team member.</p></div><div style="height: 16px;"></div><div style="height: 1px; background: #1A1A1A;"></div><div style="height: 15px;"></div></div><div class="hh-ar hh-ar2" style="overflow: hidden;"><div style="position: relative; height: 32px;"><img src="${IMG('hh/values-t2.webp')}" alt="Customer focused" style="display: block; width: 641px; height: 32px;"><span style="position: absolute; right: 6px; top: 6px; width: 20px; height: 20px;"><i style="position: absolute; left: 0; top: 9.25px; width: 20px; height: 1.5px; background: #1A1A1A;"></i><i class="hh-av hh-av2" style="position: absolute; left: 9.25px; top: 0; width: 1.5px; height: 20px; background: #1A1A1A;"></i></span></div><div class="hh-ab hh-ab2" style="overflow: hidden;"><p style="margin: 0; padding-top: 20px; max-width: 600px; font-family: 'Instrument Sans', Inter, sans-serif; font-size: 18px; line-height: 30px; color: #1A1A1A;">Homes designed and built for every stage and phase of life, because no two buyers are alike.</p></div><div style="height: 16px;"></div><div style="height: 1px; background: #1A1A1A;"></div><div style="height: 15px;"></div></div><div class="hh-ar hh-ar3" style="overflow: hidden;"><div style="position: relative; height: 32px;"><img src="${IMG('hh/values-t3.webp')}" alt="Quality provider" style="display: block; width: 641px; height: 32px;"><span style="position: absolute; right: 6px; top: 6px; width: 20px; height: 20px;"><i style="position: absolute; left: 0; top: 9.25px; width: 20px; height: 1.5px; background: #1A1A1A;"></i><i class="hh-av hh-av3" style="position: absolute; left: 9.25px; top: 0; width: 1.5px; height: 20px; background: #1A1A1A;"></i></span></div><div class="hh-ab hh-ab3" style="overflow: hidden;"><p style="margin: 0; padding-top: 20px; max-width: 600px; font-family: 'Instrument Sans', Inter, sans-serif; font-size: 18px; line-height: 30px; color: #1A1A1A;">Consistent quality, in-house architecture, and personalized design options.</p></div><div style="height: 16px;"></div><div style="height: 1px; background: #1A1A1A;"></div><div style="height: 15px;"></div></div><div class="hh-ar hh-ar4" style="overflow: hidden;"><div style="position: relative; height: 32px;"><img src="${IMG('hh/values-t4.webp')}" alt="Community partner" style="display: block; width: 641px; height: 32px;"><span style="position: absolute; right: 6px; top: 6px; width: 20px; height: 20px;"><i style="position: absolute; left: 0; top: 9.25px; width: 20px; height: 1.5px; background: #1A1A1A;"></i><i class="hh-av hh-av4" style="position: absolute; left: 9.25px; top: 0; width: 1.5px; height: 20px; background: #1A1A1A;"></i></span></div><div class="hh-ab hh-ab4" style="overflow: hidden;"><p style="margin: 0; padding-top: 20px; max-width: 600px; font-family: 'Instrument Sans', Inter, sans-serif; font-size: 18px; line-height: 30px; color: #1A1A1A;">Building value and enriching the lives of employees, customers, and community partners.</p></div><div style="height: 16px;"></div><div style="height: 1px; background: #1A1A1A;"></div><div style="height: 15px;"></div></div></div></div></div></div><figcaption>The About page’s values open one at a time. The open item takes the whole panel, so the section never changes height.</figcaption></figure>
<p><strong>A warmer, photography-led look.</strong> Large lifestyle photos lead. The brand blue is kept for type and the footer, and a soft sage and tan replace the harsh blue and gold blocks. Serif headings add warmth, and motion only responds to what the visitor does.</p>
<figure class="fig hh-fig"><div class="hh-anim hh-map"><div style="border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; background: #FFFFFF;">
      <div style="height: 36px; display: flex; align-items: center; gap: 8px; padding: 0 16px; border-bottom: 1px solid #E5E5E5; background: #F4F4F2;"><i style="width: 10px; height: 10px; border-radius: 50%; background: #CFCFCB;"></i><i style="width: 10px; height: 10px; border-radius: 50%; background: #CFCFCB;"></i><i style="width: 10px; height: 10px; border-radius: 50%; background: #CFCFCB;"></i><span style="margin-left: 16px; font-size: 12px; color: #6B6B6B;">hhhunthomes.com/communities</span></div>
      <div style="position: relative;"><img src="${IMG('hh/map-base.webp')}" alt="Community list beside a map of Wilmington" style="display: block; width: 100%;"><img class="hh-lm-pop" src="${IMG('hh/map-pop.webp')}" alt="Hovering a map pin shows that community's card" style="position: absolute; left: 69.0625%; top: 26.2274%; width: 20%;"><svg class="hh-lm-cur" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style="position: absolute; left: 58%; top: 88%; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.35));"><path d="M4 2l15 9.5-6.6 1.4 3.9 7.6-2.9 1.5-3.9-7.7L4 19z" fill="#FFFFFF" stroke="#111111" stroke-width="1.4" stroke-linejoin="round"></path></svg></div>
    </div></div><figcaption>Hovering a pin on the map shows that community’s photo, price, and key facts without leaving the list.</figcaption></figure>
<p><strong>Words that sound like HHHunt.</strong> “New Home Advisor” instead of “sales team,” “Text us” instead of “chat,” and “Calculate my payment” instead of “mortgage calculator.”</p>

<h2>Outcome</h2>
<p>HHHunt approved the designs, and engineers are building the new site on Homefiniti. It connects to their CRM and home-building systems, keeps the tools buyers rely on (texting, interactive floor plans, virtual tours, community maps, and the payment calculator), and sends listings to Zillow, Realtor.com, Homes.com, and NewHomeSource.</p>

<h2>Reflections</h2>
<p>The most useful thing I did was decide what each page is for before designing it. Once every template had one job, the layouts got simpler, and conversations with HHHunt moved from “can we add another button” to “which action matters most here.”</p>
`},

/* ===================================================== SCENTBRIDGE */
{
  id: 'scentbridge', cat: 'web-design', group: null,
  title: 'ScentBridge', client: 'Southbound Digital', year: '2024',
  tags: ['Ecommerce', 'B2B', 'Website'],
  kicker: 'Merging a B2B marketing site and an ecommerce site into one website that serves both audiences',
  cover: { img: 'scentbridge-product.webp' },
  meta: [
    ['Role', 'UX/UI Designer, Southbound Digital Marketing & Branding Solutions'],
    ['Tools', 'Sketch, Photoshop, Illustrator'],
    ['Year', '2024'],
  ],
  body: `
<h2>Overview</h2>
<p>ScentBridge had two separate websites: a B2B marketing site and an ecommerce site. I redesigned them as one website that could serve both audiences, with a more contemporary look and a better shopping and checkout experience.</p>
${fig('scentbridge-nav.webp', 'One navigation for both audiences: shopping and business solutions side by side.', 'fig-wide')}

<h2>The challenge</h2>
<p>Two audiences with different goals were split across two sites. The work was to merge them without making either audience work harder, elevate the web aesthetic to better reflect a contemporary brand identity, and improve the user experience in shopping and checkout.</p>

<h2>What I delivered</h2>
<p>I produced low- and high-fidelity mockups for cross-functional team review and detailed developer notes for handoff, and I designed an operational online ordering workflow.</p>
${fig('scentbridge-product.webp', 'Product detail page for a fragrance cartridge.', 'fig-wide')}
${figPair(fig('scentbridge-business.webp', 'Business solutions page.', 'fig-scroll'), fig('scentbridge-tech.webp', 'Technology page.', 'fig-scroll'))}

<h2>Outcome</h2>
<p>We launched the new ScentBridge website, and it increased both ecommerce sales conversions and marketing conversions.</p>
${fig('scentbridge-cart.webp', 'The cart drawer, part of the redesigned ordering workflow.', 'fig-wide')}
`},

/* ===================================================== MENSUITS */
{
  id: 'mensuits', cat: 'web-design', group: null,
  title: 'MenSuits', client: 'Southbound Digital', year: '2024',
  tags: ['Ecommerce', 'Mobile', 'Website'],
  kicker: 'Recreating a menswear store’s website to reflect a sophisticated brand and make shopping and checkout easier',
  cover: { img: 'mensuits-home.webp' },
  meta: [
    ['Role', 'UX/UI Designer, Southbound Digital Marketing & Branding Solutions'],
    ['Tools', 'Sketch, Photoshop, Illustrator'],
    ['Year', '2024'],
  ],
  body: `
<h2>Overview</h2>
<p>I recreated the MenSuits website with three points of focus: elevate the web aesthetic to better reflect a sophisticated brand identity, improve the user experience in shopping and checkout, and support a successful product launch.</p>
${stats([['+71%', 'monthly revenue from online orders']])}
${fig('mensuits-home.webp', 'The new homepage.', 'fig-wide')}

<h2>What I delivered</h2>
<p>I produced low- and high-fidelity mockups for cross-functional team review, including desktop and mobile views of the cart and filtering experiences, plus detailed developer notes for handoff and an operational online ordering workflow.</p>
${fig('mensuits-filter-desktop.webp', 'Filtering on desktop.', 'fig-wide')}
${fig('mensuits-cart-desktop.webp', 'The cart on desktop.', 'fig-wide')}
${figPair(fig('mensuits-filter-mobile.webp', 'Filtering on mobile.', 'fig-phone'), fig('mensuits-cart-mobile.webp', 'The cart on mobile.', 'fig-phone'))}

<h2>Outcome</h2>
<p>We launched the new website and its products, and online orders grew monthly revenue by 71%.</p>
${figPair(fig('mensuits-photoshoot.webp', 'From the product launch photoshoot.'), fig('mensuits-portrait.webp', 'Launch photography.'))}
`},

/* ===================================================== STERLING LOGO */
{
  id: 'sterling-sewn-logo', cat: 'branding', group: null,
  title: 'Sterling Sewn Logo', client: 'Southbound Digital', year: '2024',
  tags: ['Logo', 'Brand guide'],
  kicker: 'Redesigning a luxury menswear brand’s logo so its identity matches its values',
  cover: { img: 'sterling-lockup.webp' },
  meta: [
    ['Role', 'UX/UI Designer, Southbound Digital Marketing & Branding Solutions'],
    ['Tools', 'Adobe Illustrator'],
    ['Year', '2024'],
  ],
  body: `
<h2>Overview</h2>
<p>Sterling Sewn is a family-owned luxury menswear brand. I redesigned its logo so the brand’s visual identity reflects its intended identity and values.</p>
<p>This was the first of two projects I did for Sterling Sewn. <a href="#sterling-sewn-labels">The garment label design</a> followed.</p>
<div class="logo-stage">
  <img src="${IMG('sterling-logo.webp')}" alt="Sterling Sewn monogram logo">
  <img src="${IMG('sterling-wordmark.webp')}" alt="Sterling Sewn stacked wordmark">
</div>

<h2>The challenge</h2>
<p>During the review process, it became clear that the original logo, created when the brand began, inadvertently resembled imagery tied to harmful extremist symbolism. The resemblance was unintentional, but addressing it was essential. The brand’s values stand in direct opposition to those associations, so the redesign had to make that clear.</p>

<h2>What I delivered</h2>
<p>I delivered the final logo design as packaged design files, along with an updated brand style guide.</p>
${fig('sterling-brand-kit.webp', 'The updated brand style guide: logo, wordmarks and type.')}

<h2>Outcome</h2>
<p>The client was thrilled with the new logo and was excited to design new garment labels, tags, and marketing materials.</p>
`},

/* ===================================================== STERLING LABELS */
{
  id: 'sterling-sewn-labels', cat: 'branding', group: null,
  title: 'Sterling Sewn Garment Labels', client: 'Southbound Digital', year: '2025',
  tags: ['Print', 'Textile', 'Packaging'],
  kicker: 'Designing woven brand labels and trims for a new line of suits',
  cover: { img: 'sterling-label-in-suit.webp', pos: '50% 82%' },
  meta: [
    ['Role', 'UX/UI Designer, Southbound Digital Marketing & Branding Solutions'],
    ['Tools', 'Adobe Illustrator'],
    ['Year', '2025'],
  ],
  body: `
<h2>Overview</h2>
<p>Sterling Sewn was launching a new line of suits called The Heritage Collection. I designed the woven brand labels and supporting trims for it.</p>
<p>Sterling Sewn is a family-owned luxury menswear brand. This project followed <a href="#sterling-sewn-logo">my redesign of its logo</a>.</p>

<h2>The challenge</h2>
<p>The collection needed labels and trims in many sizes and formats, so I designed a system that worked across all of them and stayed consistent with the brand.</p>

<h2>What I delivered</h2>
<p>I delivered print-ready, packaged design files.</p>

<h2>Outcome</h2>
<p>The client was pleased with the garment tags. Sterling Sewn manufactured them and sold them with The Heritage Collection.</p>
${figPair(fig('sterling-label-in-suit.webp', 'The finished label, sewn into a Heritage Collection jacket.'), fig('mensuits-detail.webp', 'The Heritage Collection.'))}
`},
];

/* resume --------------------------------------------------------------- */
const RESUME = {
  summary: 'Senior Product Designer with 9+ years of experience designing B2B SaaS platforms and enterprise applications. Currently leads design for Homefiniti, a SaaS platform that powers hundreds of home builder websites and their Zillow and Realtor.com listings. Previously spent four years designing Lowe’s internal merchandising tools, used daily by thousands of employees. Grounds complex workflow design in user research, journey mapping, and usability testing, and partners closely with product and engineering, using Claude Code to build Figma component libraries that mirror production code so designs ship as intended.',
  jobs: [
    { co: 'Oneil Interactive', where: 'Baltimore, MD', role: 'Senior Product Designer', dates: '03/2026 – Present', points: [
      'Lead end-to-end product design for Homefiniti, Oneil Interactive’s B2B SaaS platform behind hundreds of home builder websites, owning its UX strategy and shaping roadmap priorities with product and engineering partners',
      'Redesign and optimize the entire Homefiniti application, replacing a legacy admin theme with a modern, component-based UI and restructuring its information architecture, navigation, and terminology; engineers now build from these designs',
      'Conduct stakeholder and user interviews, UX audits, and industry research, synthesizing findings into personas, journey maps, user flows, and design decisions',
      'Build a Figma component library and map its design tokens to developers’ CSS, keeping components and interaction patterns in sync between Figma and code, and generate components with Claude Code',
      'Design, prototype, and usability-test high-fidelity interfaces in Figma, presenting design rationale to stakeholders and partnering with engineering through Agile sprints, handoff, and design QA',
      'Lead company-wide migration from Adobe XD to Figma, training 30+ people and creating the workflow, templates, and role-specific documentation the entire team now uses',
      'Create buyer personas and journey maps, validate them with leadership, and equip sales to use them in client kickoffs and designers to guide UX decisions',
    ]},
    { co: 'Southbound Digital Marketing & Branding Solutions', where: 'Columbia, SC', role: 'UX/UI Designer', dates: '04/2024 – 03/2026', points: [
      'Designed and built responsive Shopify ecommerce websites for a range of client brands, including MenSuits, ScentBridge, Giorgio Men’s Wear, WeddingSuits.com, and Sticky Fingers',
      'Designed digital assets for client websites in Adobe Creative Suite, from page graphics and product imagery to brand elements',
      'Redesigned ecommerce experiences on desktop and mobile, including carts and product filtering, helping grow MenSuits’ monthly online revenue 71%',
      'Created logos and brand style guides, including a new identity for luxury menswear brand Sterling Sewn',
    ]},
    { co: 'Lowe’s Companies, Inc.', where: 'Charlotte, NC', role: 'Digital Product Designer', dates: '04/2020 – 03/2024', points: [
      'Owned design as the sole designer for two internal merchandising applications that thousands of employees relied on, the Cluster and Assortment Planning Tool and the Pricing Tool, two years each',
      'Carried each product’s design decisions through multiple releases and handoffs, including the Pricing Tool’s expansion to Canada',
      'Designed and shipped complex workflows, data tables, and notification features across multiple releases, taking work from wireframes and prototypes through engineering handoff',
      'Conducted one-on-one user interviews and discovery research, synthesizing findings into personas, affinity maps, swim lanes, and current-state user flows',
      'Facilitated ideation, prioritization, and alignment workshops with product managers, UX architects, and users, and tested low- and high-fidelity prototypes with users before handoff',
      'Represented all merchandising product UX designers on Lowe’s Design Council, ensuring new components and workflows aligned with the enterprise UI library while designing custom components for each product, such as a notification center, dynamic data tables, and data visualization tools',
      'Established a design critique and peer-review process among UX designers and architects, and mentored and onboarded new team members, including a new UX architect',
    ]},
    { co: 'Ecomdash', where: 'Charlotte, NC', role: 'UX/UI Designer', dates: '05/2017 – 04/2020', points: [
      'Led end-to-end design and front-end development of the company’s WordPress marketing website, from wireframes and high-fidelity mockups in Adobe XD through HTML and CSS to launch',
      'Redesigned the site based on A/B test results from Google Optimize and behavior data from Google Analytics and Hotjar, reducing bounce rate 18%, increasing session duration 16%, and growing traffic 8% year over year',
      'Partnered with the product UX Director in Figma on a design system and component specs, making the move from marketing websites to software design',
      'Led UI design improvements for the Ecomdash product, presenting recommendations to development teams to inform the product roadmap',
    ]},
  ],
  education: { school: 'University of South Carolina', where: 'Columbia, SC', degree: 'Bachelor of Arts in Visual Communications, <em>cum laude</em>', year: '2015' },
  skills: [
    ['Design', 'Product Design, User-Centered Design (UCD), User Experience (UX) Design, User Interface (UI) Design, Interaction Design, Visual Design, Brand Design, Ecommerce Design, UX Best Practices, Information Architecture, Mobile Design, Responsive Design, Native Mobile App Design, B2B SaaS Design, Enterprise Software Design, Data-Dense Interface Design, Analytics Products, Dashboard Design, Data Tables, Data Visualization, Form Design, Complex Workflows, Error States & Edge Cases, Microinteractions & UI Animation, Motion Design, Iconography & Illustration, Content Design & UX Writing, Accessibility (WCAG 2.2)'],
    ['Design Systems', 'Enterprise Design Systems, Component Libraries, Design Tokens, Interaction Patterns, Design Specifications, Design Documentation, Design QA, Design Handoff'],
    ['Research', 'User Research, User Interviews, Stakeholder Interviews, Contextual Inquiry, Usability Testing, Heuristic Evaluation, UX Audits, Card Sorting, Tree Testing, Personas, Journey Mapping, Storyboarding, Affinity Mapping, Competitive Analysis, A/B Testing, Data-Informed Design'],
    ['Process', 'Design Sprints, Workshop Facilitation, Lean UX, MVP Definition, Wireframing, Prototyping, User Flows, Design Thinking, Agile Methodologies, Cross-Functional Collaboration, Stakeholder Communication, Product Strategy, Mentoring, AI-Assisted Design, Generative AI'],
    ['Web', 'Web Design, HTML & CSS, Content Management Systems (CMS)'],
    ['Software', 'Figma, FigJam, Miro, Sketch, Adobe XD, Adobe Creative Suite (Illustrator, Photoshop, InDesign), InVision, Abstract, UserTesting, JIRA, Confluence, ClickUp, WordPress, Shopify, Squarespace, Git/GitHub, Netlify, Hotjar, AI Design Tools (Claude, Claude Code, Figma Make, ChatGPT)'],
    ['Certifications', 'Google Analytics, Claude Code'],
  ],
};

const CONTACT = {
  email: 'haleyacloyd@gmail.com',
  mailto: 'mailto:haleyacloyd@gmail.com?subject=Saw%20your%20portfolio%2C%20let%E2%80%99s%20talk',
  linkedin: 'https://www.linkedin.com/in/haleycloyd',
  location: 'Asheville, NC',
};

/* hero stats. Set tbd: true on any number still to confirm; it shows with a dashed outline until filled in. */
const STATS = [
  { n: '9+', l: 'Years designing software' },
  { n: '5+', l: 'Years designing internal products' },
  { n: '100+', l: 'Websites powered by the platform I design' },
  { n: '30+', l: 'People I trained on a new Figma workflow' },
];

/* top skills, shown over the photo band before the case studies */
const SKILLS = [
  ['UX research & synthesis', 'Interviews, audits, personas and journey maps that turn into design decisions.'],
  ['Information architecture', 'Navigation, naming and flows for complex, data-heavy tools.'],
  ['Complex workflows', 'Multi-step flows, approvals and exceptions, designed for when things go wrong.'],
  ['Interaction & UI design', 'Workflows, states and edge cases, prototyped and tested with real users.'],
  ['Design systems', 'Figma libraries and tokens that mirror production code, so designs ship as intended.'],
];

/* logo strip under the hero */
const LOGOS = [
  { src: 'logos/lowes.png', name: 'Lowe\u2019s', h: 40, w: 87 },
  { src: 'logos/sterling-script.png', name: 'Sterling Sewn', h: 52, w: 78 },
  { src: 'logos/homefiniti.png', name: 'Homefiniti', h: 24, w: 130 },
  { src: 'logos/mensuits.png', name: 'MenSuits', h: 40, w: 88 },
  { src: 'logos/southbound.png', name: 'Southbound', h: 26, w: 190 },
  { src: 'logos/sticky-fingers.png', name: 'Sticky Fingers Smokehouse', h: 44, w: 91 },
  { src: 'logos/sterling-sewn.png', name: 'Sterling Sewn wordmark', h: 34, w: 88 },
  { src: 'logos/giorgio.png', name: 'Giorgio Men\u2019s Wear', h: 42, w: 96 },
];

/* skills and tools section */
/* skills highlight on the homepage (the full list lives on the resume) */
const HIGHLIGHTS = [
  ['Complex workflows', 'Enterprise & SaaS'],
  ['Design systems', 'Figma in sync with code'],
  ['User research', 'From interviews to decisions'],
  ['Information architecture', 'Navigation & naming'],
  ['Prototyping & testing', 'With the people who use it'],
  ['Design leadership', 'Process, critique & mentoring'],
];
const TOOLS_LINE = ['Figma', 'FigJam', 'Miro', 'Claude Code', 'Jira'];
