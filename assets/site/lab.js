/* Ferrous sandbox: preview switches + optional icon set.
   Everything here is additive: delete this file, lab.css and their two tags to remove it all. */
(function () {
  var D = document.documentElement, KEY = 'ferrousLab4';
  var OPTS = [
    { k: 'dc-calm', t: 'Less is more (declutter, more air)', d: 1 },
    { k: 'ic-why', t: 'Icons: why-us cards', d: 0 },
    { k: 'ic-stats', t: 'Icons: big numbers', d: 0 },
    { k: 'ic-chips', t: 'Icons: contact highlights', d: 1 },
    { k: 'ic-fac', t: 'Icons: workshop lists', d: 0 },
    { k: 'ic-foot', t: 'Icons: footer email + phone', d: 0 },
    { k: 'ic-hero', t: 'Icons: hero stat row (phones only)', d: 0 },
    { k: 'ic-motion', t: 'Icon motion', d: 1 },
    { k: 'co-hero', t: 'Company pages: minimal layout', d: 1 },
    { k: 'k-chips-on', t: 'Company pages: tag chips under paragraphs', d: 0 },
    { k: 'mn-new', t: 'Phone menu: new burger + glass panel', d: 1 },
    { k: 'btn-pill', t: 'Secondary buttons as pills (with rounded corners only)', d: 0 },
    { k: 'num-ol', t: 'Outlined numbers on why-us cards', d: 1 },
    { k: 'mo-soft', t: 'Smooth reveals + touch feedback', d: 1 },
    { k: 'rg-tone', t: 'Ring: a hair darker, less yellow', d: 1 },
    { k: 'rg-mirror', t: 'Ring: polished mirror finish', d: 0 },
    { k: 'rg-int', t: 'Ring: cursor + tap interaction', d: 1 },
    { k: 'rg-white2', t: 'Ring: a second white light', d: 1 },
    { k: 'hx-grain', t: 'Hero: film grain', d: 0 },
    { k: 'hx-drift', t: 'Hero: red corner glow slowly drifts', d: 1 },
    { k: 'u-edge', t: 'Idea: cursor-lit card edges', d: 1 },
    { k: 'u-spark', t: 'Idea: weld sparks on button press', d: 1 },
    { k: 'mo-ios', t: 'Motion: spring physics, press + hover feedback', d: 1 },
    { k: 'u-forge', t: 'Idea: forge-heat headings (red words cool from white-hot)', d: 1 },
    { k: 'u-gauge', t: 'Idea: molten scroll gauge in the nav', d: 0 },
    { k: 'u-haptic', t: 'Idea: haptic taps on Android', d: 1 },
    { k: 'u-rail', t: 'Idea: section rail (desktop, right edge)', d: 0 },
    { k: 'u-sheen', t: 'Idea: footer wordmark catches the light as you scroll', d: 1 },
    { k: 'tx-tight', t: 'Tighter paragraph line height', d: 1 },
    { k: 'tx-wrap', t: 'Balanced text wrapping', d: 1 },
    { k: 'lay-fit', t: 'Page fit for PC + phone widths', d: 1 },
    { k: 'cp-new', t: 'Shorter copy (new text)', d: 1 }
  ];
  var PT = [['wipe', 'Glow wipe'], ['fade', 'Fade'], ['none', 'None']];
  var LB = [['both', 'Both'], ['icon', 'Icons'], ['text', 'Text']];
  var RS = [['fly', 'Fly through'], ['flip', 'Half-flip'], ['off', 'Off']];
  var RB = [['n', 'Normal'], ['d1', 'Darker'], ['d2', 'Darkest']];
  var DN = [['normal', 'Normal'], ['compact', 'Compact']];
  var HA = [['center', 'Centred'], ['left', 'Left']];
  var MI = [['right', 'Beside arrow'], ['under', 'Under logo'], ['above', 'Above logo']];
  var DEH = [['model', '3D model'], ['depth', 'Photo in 3D'], ['lens', 'Lens'], ['studio', 'Studio light'], ['tilt', 'Tilt'], ['zoom', 'Zoom']];
  var FA = [['orig', 'Original'], ['refined', 'Refined']];
  var SH = [['cut', 'Ferrous cut'], ['round', 'Rounded'], ['sharp', 'Sharp']];
  var CHL = [['classic', 'Classic'], ['stage', 'Stage (new)']];
  var GL = [['off', 'Off'], ['blur', 'Blur'], ['dark', 'Blur darker'], ['liquid', 'Liquid']];
  // on the real site the settings are fixed (the final choices are the defaults above) and the preview panel is not shown
  var LIVE = /(^|\.)ferrous\.co\.in$|\.vercel\.app$/.test(location.hostname);
  var st = {};
  if (!LIVE) try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { st = {}; }
  function val(k, d) { return k in st ? st[k] : d; }
  function apply() {
    OPTS.forEach(function (o) { D.classList.toggle(o.k, !!val(o.k, o.d)); });
    D.setAttribute('data-pt', 'blur');
    D.setAttribute('data-lbl', val('lbl', 'icon'));
    D.setAttribute('data-rs', val('rs', 'fly'));
    D.setAttribute('data-rb', val('rb', 'n'));
    D.setAttribute('data-chl', val('chl', 'stage'));
    D.setAttribute('data-shape', val('shape', 'cut'));
    D.setAttribute('data-gl', val('gl', 'blur'));
    D.setAttribute('data-dn', val('dn', 'normal'));
    D.setAttribute('data-ha', val('ha', 'center'));
    D.setAttribute('data-deh', val('deh', 'model'));
    D.setAttribute('data-mi', val('mi', 'right'));
    D.setAttribute('data-fa', val('fa', 'refined'));
    {   // the approved settings (also written on <html>; on the live site they are fixed)
      D.setAttribute('data-ti', val('ti', 'e')); D.setAttribute('data-tsp', val('tsp', '1.5')); D.setAttribute('data-mv', val('mv', '1')); D.setAttribute('data-dm', val('dm', '1')); D.setAttribute('data-fh', val('fh', '1')); D.setAttribute('data-fsp', val('fsp', '2')); D.setAttribute('data-fl', val('fl', '1')); D.setAttribute('data-tcol', val('tcol', 'graphite')); D.setAttribute('data-hi', val('hi', '1')); D.setAttribute('data-hl', val('hl', '1')); D.setAttribute('data-rv', 'eye'); D.setAttribute('data-hs', val('hs', 'f')); D.setAttribute('data-tbo', val('tbo', '1')); D.setAttribute('data-thw', val('thw', '1')); D.setAttribute('data-nx', val('nx4', 'dark')); D.setAttribute('data-nwd', val('nwd', 'b')); D.setAttribute('data-nwu', val('nwu', '0')); D.setAttribute('data-rvp', 'live'); D.setAttribute('data-fgm', val('fgm', 'shaft')); D.setAttribute('data-rvb', val('rvb', 'crouch')); D.setAttribute('data-tnat', val('tnat', '1')); D.setAttribute('data-rva', val('rva', 'follow')); D.setAttribute('data-rvm', 'rotor'); D.setAttribute('data-man', val('man', '2')); D.setAttribute('data-who', val('who', 'n')); D.classList.toggle('brand-gate', val('mv', '1') !== '1' && !!D._bg); D.classList.toggle('bg2', val('mv', '1') === '1' && !!D._bg);
      if (!document.getElementById('nextcss')) { var nl = document.createElement('link'); nl.rel = 'stylesheet'; nl.id = 'nextcss'; var m2 = document.querySelector('script[src*="lab.js"]'), b2 = m2 ? m2.src : location.href; nl.href = new URL('next.css?v=7bfd94d8', b2).href; document.head.appendChild(nl); }
    }
    {   // dark mode: graphite home hero
      D.setAttribute('data-dg', 'hero'); D.setAttribute('data-dh', '1');
      D.setAttribute('data-dcalm', '0'); D.setAttribute('data-dpt', 'steel'); D.setAttribute('data-dem', '1'); D.setAttribute('data-drb', 'live');
      var tc = document.querySelector('meta[name="theme-color"]'); if (tc && !isLightNow()) tc.setAttribute('content', (D.getAttribute('data-dg') === '1' || (D.getAttribute('data-dg') === 'hero' && D.getAttribute('data-hx') === '1')) ? (matchMedia('(max-width:760px)').matches && D.getAttribute('data-dg') === 'hero' ? '#101010' : '#0c0c0c') : '#000000');
    }
    if (typeof glassSync === 'function' && cpReady) glassSync();
    if (typeof copySwap === 'function' && document.body && cpReady) copySwap();
  }
  var cpReady = false;
  function isLightNow() { return D.getAttribute('data-theme') === 'light'; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  apply();   // runs in <head>, so the page paints with the right switches


  /* ---------- copy: shorter text, swappable both ways ---------- */
  var CP = [["For three decades, thermal power plants across India have trusted us with their most critical components: <strong>new spares manufactured and developed from scratch</strong>, and worn parts <strong>reconditioned or superconditioned to outlast the originals.</strong> Coal burner assemblies, journal assemblies, screw conveyors, crusher rotors, ID fans and more.", "Thirty years of critical spares for India's thermal power plants: <strong>built new</strong>, or <strong>restored to outlast the original.</strong>"], ["The heavy engineering powerhouse of the Ferrous Group: <strong>1,70,000 sq. ft.</strong>, a 10-ton EOT crane and jobs up to <strong>15 tons</strong>. Heavy MS &amp; SS fabrication, precision machining and reconditioning for cement and steel plants pan India.", "Heavy fabrication, machining and reconditioning for India's cement and steel plants. <strong>1,70,000 sq. ft.</strong>, jobs up to <strong>15 tons</strong>."], ["The <strong>Ferrous Telescopic Belt Conveyor</strong> extends straight into trucks and containers, cutting loading and unloading time and manpower by <strong>over 60%</strong>. Ground tested 24×7 in rough operating environments, and built to last.", "The <strong>Ferrous Telescopic Belt Conveyor</strong> reaches straight into trucks and containers, cutting loading time and manpower by <strong>over 60%</strong>."], ["Heavy fabrication, precision machining and equipment reconditioning for cement and steel plants pan India. An EWAC authorised reclamation centre and the RAL specialists of the industry with 100+ rotary air locks delivered.", "Heavy fabrication, precision machining and reconditioning for cement and steel plants across India. An EWAC authorised reclamation centre and the RAL specialists, with 100+ rotary air locks delivered."], ["Advanced material handling and automation for large-scale industry. Telescopic belt conveyors that cut loading time and manpower by over 60%, built with VFD-controlled drives, European motors and safety systems engineered in from day one.", "Telescopic belt conveyors and material handling that cut loading time and manpower by over 60%. VFD-controlled drives, European motors and safety engineered in from day one."], ["A large share of our business comes from regular, repeat orders, the strongest testimony to consistency we know.", "Most of our work is repeat business, the best proof of consistency we know."], ["From one visionary's consultancy in 1985 to a multi-company group serving India's heaviest industries. Every milestone below was earned on the shop floor.", "From one consultancy in 1985 to a multi-company group serving India's heaviest industries. Every milestone was earned on the shop floor."], ["After decades in heavy chemicals and engineering across India and abroad, founder Shri. Ramesh Manglik", "After decades in heavy chemicals and engineering, founder Shri. Ramesh Manglik"], ["Seeing how poor-quality equipment was holding chemical industries back, he establishes an engineering unit in Chandrapur to manufacture chemical plant machinery.", "Seeing poor-quality equipment hold the chemical industry back, he sets up an engineering unit in Chandrapur to build better plant machinery."], ["Deepak Manglik, mechanical engineer and MBA, joins and anticipates immense growth in the power sector. A second unit is born to diversify the group.", "Deepak Manglik, mechanical engineer and MBA, joins and takes the group into power with a second unit."], ["Demand outgrows capacity. The third unit rises over 1,60,000 sq. ft. at Tadali MIDC, specializing in heavy engineering jobs up to 15 tons.", "Demand outgrows capacity. The third unit rises over 1,60,000 sq. ft. at Tadali MIDC, built for heavy jobs up to 15 tons."], ["A reputation built on in-house manufacturing, reliable systems and real-world experience earned with prestigious clients across power, steel, cement, automation and defence.", "A reputation built on in-house manufacturing and real-world experience, earned with clients across power, steel, cement, automation and defence."], ["The visionary who understood that better equipment builds better industries, and started the company that proves it.", "He believed better equipment builds better industries, and started the company that proves it."], ["30+ years of technical and managerial expertise in engineering and manufacturing, leading the group's expansion across power, cement, steel and defence.", "30+ years of engineering and manufacturing leadership, driving the group's growth across power, cement, steel and defence."], ["State-of-the-art facilities across <strong>three units and 2,00,000+ sq. ft.</strong>, with world-class heavy engineering machinery and a fabrication capacity of <strong>600 tons per annum.</strong>", "<strong>Three units across 2,00,000+ sq. ft.</strong>, with heavy engineering machinery and <strong>600 tons</strong> of fabrication capacity a year."], ["From here, every corner of the country is within reach: <strong>faster delivery, lower logistics cost and quick response to urgent repairs, anywhere in India.</strong>", "<strong>Faster delivery, lower logistics cost and quick response to urgent repairs, anywhere in India.</strong>"], ["+ years</strong> of engineering excellence. Manufacturing and repairing heavy industrial equipment for the Power, Cement, Steel and Defence sectors.", "+ years</strong> of manufacturing and repairing heavy industrial equipment for Power, Cement, Steel and Defence."], ["The heavy engineering powerhouse of the Ferrous Group: <strong>1,70,000 sq. ft.</strong>, a 10-ton EOT crane and jobs up to <strong>15 tons</strong>. Heavy MS &amp; SS fabrication, precision machining and reconditioning for cement and steel plants pan India.", "<strong>1,70,000 sq. ft.</strong>, a 10-ton EOT crane and jobs up to <strong>15 tons</strong>. Heavy MS &amp; SS fabrication, precision machining and reconditioning for cement and steel plants across India."], ["Our signature product. <strong>Grab it and spin it</strong>, then slide through the full size range we build, from a compact <strong>400 mm</strong> valve to a monster <strong>2.5 m</strong> unit, shown to true scale against a person. The number is the rotor diameter; the machine around it is even bigger.", "Our signature product. <strong>Spin it</strong>, then slide from a compact <strong>400 mm</strong> valve to a <strong>2.5 m</strong> unit, shown to scale against a person. The number is the rotor diameter."], ["RAL valves control material flow between pressure zones, the most punishing corners of a cement plant. Ours are engineered to outlast the conditions they were designed for, and we documented exactly how.", "RAL valves control material flow between pressure zones, the harshest corners of a cement plant. Ours are built to outlast them."], ["A rotary air lock valve sits where it hurts most: between pressure zones in kilns, preheaters, coal feed lines and dust discharge systems, eating abrasion and heat around the clock. When it leaks or wears out, the whole line pays for it. That is exactly where we have spent years getting ruthless about the details.", "A rotary air lock sits where it hurts most: between pressure zones in kilns, preheaters, coal feed and dust discharge, taking abrasion and heat around the clock. When it leaks, the whole line pays. That is where we sweat the details."], ["We have built and rebuilt more than a hundred rotary air locks. At this point there is no failure mode, duty condition or size we haven't already engineered around.", "We have built and rebuilt 100+ rotary air locks. There is no failure mode, duty or size we haven't engineered around."], ["The authorised EWAC Alloys reclamation centre in Central India. High-wear components restored with proven alloy reclamation processes, delivering high productivity and low maintenance costs.", "The authorised EWAC Alloys reclamation centre in Central India. High-wear parts restored with proven alloy processes, for higher uptime and lower maintenance cost."], ["<strong>new spares manufactured and developed from scratch</strong>, and worn parts <strong>reconditioned or superconditioned to outlast the originals.</strong> Coal burner assemblies,", "<strong>new spares built from scratch</strong>, and worn parts <strong>restored to outlast the originals.</strong> Coal burners,"], ["These are real coal burner tips from a running power plant. The left side is how they arrived. The right side is how they left. <strong>Drag the handle</strong> to see what superconditioning actually means.", "Real coal burner tips from a running power plant: left as they arrived, right as they left. <strong>Drag the handle</strong> to see what superconditioning means."], ["A new OEM part costs a fortune and takes months. A Deepak Engineering supercondition costs a fraction, arrives in committed time, and runs longer than the part it replaced, because we upgrade the wear zones the OEM never did. That is why power plants across India keep coming back, outage after outage.", "A new OEM part costs a fortune and takes months. Our supercondition costs a fraction, arrives in committed time and outlasts the original, because we upgrade the wear zones the OEM never did. That is why plants keep coming back, outage after outage."], ["Several defence contracts have followed since, manufacturing precision components where tolerance failures are simply not an option.", "More defence contracts followed, for precision parts where tolerance failure is not an option."], ["cutting loading and unloading time and manpower by <strong>over 60%</strong>. Ground tested 24×7 in rough operating environments, and built to last.", "cutting loading time and manpower by <strong>over 60%</strong>. Tested 24×7 in rough conditions and built to last."], ["<strong>Tap or hover a model card</strong> to see its reach below. The striped section is the fixed body, the red section is the telescopic extension. Watch it run through all four first.", "<strong>Tap or hover a model</strong> to see its reach. Striped is the fixed body, red is the telescopic extension."], ["Built for loading and unloading boxes and cartons in trucks and containers, with minimal training required to operate. The extension height adjusts to match your truck bed.", "Built for boxes and cartons in trucks and containers, with minimal training needed. The extension height adjusts to your truck bed."], ["Beyond the TBC, we also offer other automation equipment: belt sorters, conveyors and custom material handling systems for large-scale industry. If it moves packages, talk to us.", "Beyond the TBC: belt sorters, conveyors and custom material handling for large-scale industry. If it moves packages, talk to us."], ["Forty years of heavy engineering out of Central India. We manufacture and restore the critical components inside the country’s largest power, cement, steel and defence plants.", "Forty years of heavy engineering out of Central India, building and restoring critical parts for the country’s largest power, cement, steel and defence plants."], ["We keep strong profiles on file. If none of the roles above match what you do, tell us what you are good at and we will reach out when something opens.", "No match above? Tell us what you are good at and we will reach out when something opens."], ["40+ years of engineering excellence. Manufacturing and repairing heavy industrial equipment for the Power, Cement, Steel and Defence sectors. Engineered in Central India. Trusted pan India.", "40+ years of manufacturing and repairing heavy industrial equipment for Power, Cement, Steel and Defence. Engineered in Central India. Trusted pan India."], ["Founded in 1985 by visionary engineers, Ferrous Group has earned its place in manufacturing and repairing heavy industrial equipment across India. Four decades in, the standard hasn't moved an inch:", "Since 1985, Ferrous Group has built and repaired heavy industrial equipment across India. Four decades in, the standard hasn't moved:"], ["Since 1995, manufacturing, repairing and superconditioning critical spares for thermal power plants across India. Coal burner assemblies, journal assemblies, screw conveyors and more, plus precision components for India's defence sector including Pinaka rocket pods.", "Critical spares for thermal power plants across India since 1995, built new or superconditioned to outlast the original. Plus precision parts for defence, including Pinaka rocket pods."], ["Three units, 2,00,000+ sq. ft. and machines few in India can match, from a 3.5 m vertical lathe to a 500 MT press.", "Three units, 2,00,000+ sq. ft. and rare heavy machines, from a 3.5 m lathe to a 500 MT press."], ["2500+ projects since 1985. There is very little in heavy industry our team hasn't already built, repaired or improved.", "2500+ projects since 1985. Little in heavy industry we haven't built, repaired or improved."], ["EWAC authorised reclamation, branded materials only, and quality checked at every step.", "EWAC authorised reclamation, branded materials only and quality checks at every step."], ["Our repeat clients are the proof: jobs delivered when promised, which is why most of our business comes back.", "Jobs delivered when promised, which is why most of our business is repeat business."], ["New specialised machines are installed, accompanied by stainless steel equipment and spares fabrication.", "New specialised machines, plus stainless steel equipment and spares fabrication."], ["Reconditioning and superconditioning of critical power plant components begins: coal burner assemblies, journal assemblies, screw conveyors and more.", "Reconditioning and superconditioning of critical power plant components begins."], ["Authorised Hardox® Wearparts Center, joining SSAB's global network of fewer than 600 certified partners.", "Authorised Hardox® Wearparts Center, one of fewer than 600 worldwide."], ["Launch of Ferrous Automations Pvt. Ltd. in Chakan, Pune for automated material handling equipment.", "Ferrous Automations launches in Chakan, Pune, for automated material handling."], ["Casing liners and rotor blades in Hardox® 500 or equivalent wear steel. Dramatically longer life and durability in the most abrasive duty there is.", "Casing liners and rotor blades in Hardox® 500 or equivalent wear steel, for far longer life in the most abrasive duty."], ["We machine the casing liner from the inside and the rotor from the outside. The result is a precisely matched pair with minimal clearance between them.", "Liner machined from the inside, rotor from the outside: a matched pair with minimal clearance."], ["Less gap means less leakage across the pressure zones, which means better process efficiency and longer service life for the valve itself.", "Less gap, less leakage across pressure zones: better process efficiency and a longer-lived valve."], ["Every rotor is dynamically balanced on our own machine before assembly. Balanced rotors mean longer motor, gearbox and bearing life for you.", "Every rotor is dynamically balanced in-house, for longer motor, gearbox and bearing life."], ["OEM replacements or fully custom builds across the entire size range, with reverse engineering for obsolete designs and before/after documentation on every rebuild.", "OEM replacements or custom builds in every size, reverse engineering for obsolete designs, and documentation on every rebuild."], ["Mill rollers, burner pipes, separator rotors, screw conveyors, buckets, chutes and full custom fabrications, built new or reconditioned to better than new.", "Mill rollers, burner pipes, separator rotors, screw conveyors, buckets and chutes, built new or reconditioned better than new."], ["From the coal handling plant to the burner tip, we manufacture and restore the components that take the worst abuse in a thermal power station.", "From coal handling to the burner tip, we build and restore the parts that take the most abuse in a power station."], ["Every electrical and mechanical component comes from brands your maintenance team already trusts, and safety is engineered in from day one.", "Components from brands your maintenance team already trusts, with safety engineered in from day one."], ["Every role below is live right now. Apply online in one form, or walk in to the plant and talk to us directly.", "Every role below is open now. Apply in one form, or walk in and talk to us."], ["A 3.5 m vertical lathe, a 3 × 13 m CNC plasma bed, a 500 MT press. Equipment most workshops in India will never touch.", "A 3.5 m vertical lathe, a 3 × 13 m plasma bed, a 500 MT press. Machines most workshops never touch."], ["You will not be a row in a spreadsheet. Your work is visible, and so is the difference you make to it.", "Your work is visible here, and so is the difference you make."]];
  window.__cpFix = function (h) { if (D.classList.contains('cp-new')) CP.forEach(function (p) { h = h.split(p[0]).join(p[1]); }); return h; };
  var cpDone = false, cpEls = [];
  function copySwap() {
    if (!document.body) return;
    if (!cpDone) {
      cpDone = true;
      document.querySelectorAll('p,.lede,.tag').forEach(function (el) {
        var h = el.innerHTML, hit = CP.filter(function (p) { return h.indexOf(p[0]) > -1; });
        if (hit.length && !el.querySelector('p')) { var n = h; hit.forEach(function (p) { n = n.split(p[0]).join(p[1]); }); cpEls.push([el, h, n]); }
      });
    }
    var on = D.classList.contains('cp-new');
    cpEls.forEach(function (x) { var want = on ? x[2] : x[1]; if (x[0].innerHTML === want) return;
      var keep = [].slice.call(x[0].querySelectorAll('.hc,[data-to]'));   // live counters: carry the real nodes across
      x[0].innerHTML = want;
      x[0].querySelectorAll('.hc,[data-to]').forEach(function (n, i) { if (keep[i]) n.replaceWith(keep[i]); }); });
  }

  /* ---------- icons: 24px grid, 1.5 stroke, one family ---------- */
  var P = {
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    area: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><rect x="9" y="9" width="6" height="6" rx=".5"/>',
    focus: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    factory: '<path d="M3 20V10l5 3v-3l5 3V9l5-3v14z"/><path d="M3 20h18M7 17h2M12 17h2M17 17h1"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path class="ih" d="M12 7.5V12l3 2"/>',
    shield: '<path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z"/><path class="ik" d="m8.8 12 2.2 2.2 4.2-4.4"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path class="ih" d="M12 10v3.5l2.2 1.6"/><path d="M9.5 2.5h5M12 2.5V6"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    layers: '<path d="M12 3 3 7.5 12 12l9-4.5z"/><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20c0-2.8-1.7-5.1-4.2-6"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/>',
    route: '<circle cx="6" cy="18.5" r="2"/><circle cx="18" cy="5.5" r="2"/><path class="id" d="M8 18.5h7.5a3.25 3.25 0 0 0 0-6.5h-7a3.25 3.25 0 0 1 0-6.5H16"/>',
    bolt: '<path class="ib" d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
    truck: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3.2v3.3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2M3 12.5h18"/>',
    flame: '<path d="M12 21c-3.6 0-6.5-2.6-6.5-6.2 0-3.6 2.6-5.6 3.8-8.8.4 1.9 1.4 3 2.6 3.6.2-2.6 1.4-4.9 3.3-6.6-.3 2.6.6 4.6 2 6.4 1.2 1.6 1.8 3.2 1.8 5.1 0 3.8-3.1 6.5-7 6.5z"/><path class="ik" d="M12 21c-1.6 0-2.9-1.2-2.9-2.9 0-1.6 1.1-2.4 1.6-3.8.9 1.1 2.4 1.6 2.9 3 .2.4.3.7.3 1 0 1.5-.8 2.7-1.9 2.7z"/>',
    cog: '<g class="ig"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.4"/></g>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path class="ib" d="M12 8.5 13.2 10.8 15.5 12 13.2 13.2 12 15.5 10.8 13.2 8.5 12 10.8 10.8z"/>',
    phone: '<path d="M6.6 3.5h2.6l1.4 4-2 1.4a11 11 0 0 0 6.5 6.5l1.4-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>',
    rupee: '<path d="M7 4.5h10M7 9h10M7 4.5h3.5a4.5 4.5 0 0 1 0 9H7l7.5 6.5"/>'
  };
  function svg(n) { return '<svg class="lic lic-' + n + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + P[n] + '</svg>'; }
  function add(el, n, where) { if (!el || el.querySelector(':scope > .lic')) return; el.insertAdjacentHTML(where || 'afterbegin', svg(n)); }
  function pick(text, map, dflt) { text = (text || '').toLowerCase(); for (var i = 0; i < map.length; i++) if (map[i][0].test(text)) return map[i][1]; return dflt; }

  function icons() {
    // company card details: BASE / AREA / FOCUS / MAIL
    document.querySelectorAll('.co-meta > div > b').forEach(function (b) {
      var n = pick(b.textContent, [[/base|loc/, 'pin'], [/area|campus/, 'area'], [/focus/, 'focus'], [/mail/, 'mail']], 'focus');
      if (!b.previousElementSibling || !b.previousElementSibling.classList.contains('lic')) { b.insertAdjacentHTML('beforebegin', svg(n)); b.parentNode.classList.add('lic-row', 'lic-g-meta'); }
    });
    // why-us cards
    document.querySelectorAll('.why .wc').forEach(function (c) {
      var h = c.querySelector('h3'); if (!h) return;
      var n = pick(h.textContent, [[/facilit|equip/, 'factory'], [/decade|year/, 'clock'], [/quality|certif/, 'shield'], [/time|commit/, 'timer']], 'factory');
      var k = c.querySelector('.k'); if (k && !k.querySelector('.lic')) { k.insertAdjacentHTML('afterbegin', svg(n)); k.classList.add('lic-g-why'); }
    });
    // big numbers
    document.querySelectorAll('.stats .stat').forEach(function (s) {
      var k = s.querySelector('.k'); if (!k || k.querySelector('.lic')) return;
      var n = pick(k.textContent, [[/year/, 'cal'], [/project/, 'layers'], [/client/, 'users'], [/unit/, 'factory'], [/sq|infra/, 'area']], 'layers');
      k.insertAdjacentHTML('afterbegin', svg(n)); k.classList.add('lic-g-stats');
    });
    // contact highlights
    document.querySelectorAll('.chipl > span').forEach(function (c) {
      var n = pick(c.textContent, [[/reach|india/, 'globe'], [/km|nagpur/, 'route'], [/repair|urgent/, 'bolt'], [/logist|cost/, 'truck']], 'globe');
      add(c, n); c.classList.add('lic-g-chips');
    });
    // careers: job card rows stay as text labels (Location, Workplace, Salary)
    // workshop lists
    document.querySelectorAll('.fac .card h4').forEach(function (h) {
      var n = pick(h.textContent, [[/fabric/, 'flame'], [/machine/, 'cog'], [/special/, 'spark']], 'cog');
      if (!h.querySelector('.lic')) { h.insertAdjacentHTML('afterbegin', svg(n)); h.classList.add('lic-g-fac'); }
    });
    // footer email + phone
    document.querySelectorAll('footer a[href^="mailto:"],footer a[href^="tel:"]').forEach(function (a) {
      if (a.querySelector('svg')) return; add(a, /^tel/.test(a.getAttribute('href')) ? 'phone' : 'mail'); a.classList.add('lic-g-foot');
    });
    // hero numbers
    document.querySelectorAll('.hstats > span').forEach(function (sp) {
      var n = pick(sp.textContent, [[/year/, 'cal'], [/compan/, 'factory'], [/client/, 'users']], 'cal'); add(sp, n); sp.classList.add('lic-g-hero');
    });
    // draw-on when the icon first scrolls into view
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('lic-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
      document.querySelectorAll('.lic').forEach(function (i) { io.observe(i); });
    } else document.querySelectorAll('.lic').forEach(function (i) { i.classList.add('lic-in'); });
  }

  /* ---------- the panel ---------- */
  /* sandbox-only light lab: palette files, ring, wordmark, button concepts and colours */
  function labLight(changed) { if (LIVE) return; var H = document.documentElement;
    if (!document.getElementById('lightlab')) { var ref = document.querySelector('[data-href*="light.css"]'); if (ref) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.id = 'lightlab'; l.href = new URL(ref.getAttribute('data-href').replace(/light\.css(\?[^"]*)?$/, 'lightlab.css?v=' + Date.now()), location.href).href; document.head.appendChild(l); } }
    if (changed === 'lth') { var want = st.lth === 'light'; if (want !== isLight()) { var t = document.querySelector('.thm'); if (t) t.click(); } return; }
    var g = function (k, d) { return d; };   // light rows retired from the panel: always the live choices
    LL.forEach(function (o) { H.setAttribute('data-' + o[0], g(o[0], o[1])); });
    XS.forEach(function (o) { var k = 'x-' + o[0]; if (g(k, o[0] === 'mxart' ? 'off' : 'on') === 'off') H.setAttribute('data-' + k, 'off'); else H.removeAttribute('data-' + k); });
    H.removeAttribute('data-lv'); H.removeAttribute('data-lc'); if (g('lc', 'red') !== 'red') H.setAttribute('data-lc', g('lc', 'red'));
    if (isLight()) swapMedia(); window.dispatchEvent(new Event('fg-lab'));
  }
  /* light lab options: [key, default] (sandbox only) */
  var LL = [['lr', '30'], ['lf', 'alu'], ['lk', 'n'], ['lw', 'now'], ['la', 'amber'], ['ln', 'gun'], ['lb', 'A'], ['lb2', 'fill'], ['ptg', 'bar'], ['pmn', 'new'], ['mcl', 'smooth'], ['lsf', 'glass']];   // the final light choices (live)
  /* everything pushed live on 21 Dec, each switchable back to what was live before */
  var XS = [['tr', 'Page transition (same wipe as dark)'], ['tg', 'Theme button one-press fix'], ['logo', 'Client logos with dark lettering'], ['ring', 'Gunmetal ring in the nav'], ['glass', 'Clearer glass nav'], ['hero', 'FE and DE heroes without boxes'], ['ba', 'Restoration slider cut-outs'], ['fapl', 'FAPL page line art in grey steel'], ['mxart', 'Main page machine drawings in grey steel'], ['read', 'Darker small and ember text'], ['foot', 'Footer wordmark in gunmetal'], ['tl', 'Timeline years light up (new today)'], ['jobs', 'Home jobs banner in light (new today)']];
  function panel() { if (document.querySelector('.lab-p')) return;
    var w = document.createElement('div'); w.className = 'lab-p'; w.setAttribute('role', 'region'); w.setAttribute('aria-label', 'Preview controls');
    var LR = document.querySelector('main[data-view=main]') ? '' : '../';
    var h = '<button class="lab-t" type="button" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg><span>Preview</span></button><div class="lab-b" hidden>';
    /* old options retired from the panel; their chosen values still apply */
    function seg(title, key, list, dflt) { var o = '<div class="lab-r lab-s"><span>' + title + '</span><div class="lab-seg" data-seg="' + key + '">'; list.forEach(function (p) { o += '<button type="button" data-v="' + p[0] + '" aria-pressed="' + (val(key, dflt) === p[0]) + '">' + p[1] + '</button>'; }); return o + '</div></div>'; }
    var grp = function (t, n) { return '<div class="lab-h">' + t + '</div>' + (n ? '<p class="lab-note">' + n + '</p>' : ''); };
    h += grp('To choose');
    h += seg('Scrolling between companies', 'nx4', [['ember', 'Molten, out of the dark'], ['dark', 'Through the dark'], ['heat', 'Molten edge'], ['depth', 'Back into the dark']], 'dark');
    h += seg('Air lock hero: how it turns to glass', 'fgm', [['shaft', 'From the shaft outwards'], ['depth', 'Front to back'], ['side', 'Across, left to right'], ['all', 'All at once']], 'shaft');
    h += seg('Weight going down', 'nwd', [['a', 'Very light'], ['b', 'Light (my pick)'], ['0', 'Medium'], ['1', 'Heavy'], ['2', 'Heavier'], ['3', 'Very heavy'], ['4', 'Heaviest']], 'b');
    h += seg('Weight going up', 'nwu', [['a', 'Very light'], ['b', 'Light'], ['0', 'Medium (my pick)'], ['1', 'Heavy'], ['2', 'Heavier'], ['3', 'Very heavy'], ['4', 'Heaviest']], '0');
    h += seg('Air lock sizes: camera', 'rva', [['follow', 'Follows the size'], ['same', 'Eye level']], 'follow');
    h += seg('Small air locks: the man', 'rvb', [['crouch', 'Crouches down'], ['bend', 'Bends over it'], ['stand', 'Stays standing']], 'crouch');
    h += seg('Ferrous Automations: how he moves', 'tnat', [['1', 'Natural'], ['0', 'As before']], '1');
    h += '<details class="lab-d"><summary>Everything else</summary>';
    h += seg('Worker', 'who', [['n', 'New'], ['o', 'Original']], 'n');
    h += seg('Man on Ferrous and Deepak Engineering', 'man', [['0', 'Standing'], ['1', 'Working'], ['2', 'Working, restores the Deepak unit']], '2');
    h += seg('Belt conveyor speed', 'tsp', [['1', '1x'], ['1.5', '1.5x'], ['2', '2x'], ['2.5', '2.5x']], '1.5');
    h += seg('Air lock speed', 'fsp', [['1', '1x'], ['1.5', '1.5x'], ['2', '2x'], ['2.5', '2.5x']], '2');
    h += seg('Trucks at the dock', 'tbo', [['0', 'Load only'], ['1', 'Load, then unload']], '1');
    h += seg('Headline follows the trucks', 'thw', [['0', 'Off'], ['1', 'On']], '1');
    h += seg('Heroes react to touch and cursor', 'hi', [['0', 'Off'], ['1', 'On']], '1');
    h += seg('Heroes move as you scroll', 'hs', [['0', 'Off'], ['m', 'Mild'], ['f', 'Full']], 'f');
    h += seg('Company heroes: size of the 3D', 'hl', [['0', 'Before'], ['1', 'Same on all three']], '1');
    h += seg('Ferrous Engineering hero', 'fh', [['live', 'Live picture'], ['1', '3D, man and floor'], ['2', '3D, valve only']], '1');
    h += seg('Air lock look', 'fl', [['0', 'Before'], ['1', 'Improved']], '1');
    h += seg('Deepak scroll restore and tilt', 'dm', [['0', 'Live'], ['1', 'New']], '1');
    h += seg('Menus and top bar', 'mv', [['0', 'Live'], ['1', 'New']], '1');
    h += '<div class="lab-r lab-s"><span>404 page</span><div class="lab-seg"><a class="lab-lk" href="' + LR + '404.html">New</a><a class="lab-lk" href="' + LR + '404-before.html">Before</a></div></div></details>';
    h += '<button class="lab-x" type="button">Reset to defaults</button></div>';
    w.innerHTML = h; document.body.appendChild(w);
    var t = w.querySelector('.lab-t'), b = w.querySelector('.lab-b');
    t.addEventListener('click', function () { var o = b.hidden; b.hidden = !o; t.setAttribute('aria-expanded', o); });
    w.addEventListener('change', function (e) { var k = e.target.getAttribute('data-k'); if (!k) return; st[k] = e.target.checked ? 1 : 0; save(); apply(); });
    w.querySelectorAll('[data-seg] button').forEach(function (x) { x.addEventListener('click', function () { var g = x.parentNode, key = g.getAttribute('data-seg'); D.setAttribute('data-rv-was', D.getAttribute('data-rv') || ''); st[key] = x.getAttribute('data-v'); save(); apply(); if (key === 'who') { location.reload(); return; } if ((key === 'fl' || (key === 'rv3' && (st[key] === 'old' || D.getAttribute('data-rv-was') === 'old'))) && document.querySelector('[data-view=fe]')) { location.reload(); return; } labLight(key); w.querySelectorAll('[data-seg="' + key + '"] button').forEach(function (y) { y.setAttribute('aria-pressed', y.getAttribute('data-v') === st[key]); }); g.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === x); }); }); });
    w.querySelector('.lab-x').addEventListener('click', function () { var th = st.lth; st = {}; save(); try { localStorage.setItem('fg-theme', isLight() ? 'light' : 'dark'); } catch (e) {} location.reload(); });
  }

  /* ---------- liquid glass: real refraction, not blur ----------
     Each glass element gets its own SVG filter. A displacement map is computed from a rounded-rect
     height field (a convex glass bezel): pixels near the rim are bent inward like light through a lens edge,
     with slight colour separation, then fed to backdrop-filter. Chromium renders this; other browsers fall back to blur glass. */
  var GSEL = '.nav,.btn-s,.chip,.totop,.lab-t,.burger';
  var gNS = 'http://www.w3.org/2000/svg', gHost = null, gSeq = 0, gRO = null, gTrack = [];
  var liquidOK = (function () { var ua = navigator.userAgent; return /Chrome|Chromium|Edg\//.test(ua) && !/Firefox/.test(ua) && CSS.supports('backdrop-filter', 'url(#x)'); })();
  function gMap(w, h, r, bez) {
    var c = document.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d'), im = x.createImageData(w, h), p = im.data;
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) {
      // signed distance to the rounded rectangle edge (positive inside)
      var px = i + .5 - w / 2, py = j + .5 - h / 2, qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
      var ox = Math.max(qx, 0), oy = Math.max(qy, 0), out = Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r, d = -out;
      var k = (j * w + i) * 4, dx = 0, dy = 0;
      if (d > 0 && d < bez) {
        var t = d / bez, slope = Math.pow(1 - t, 3);            // convex squircle-ish bezel: steep at the rim, flat inside
        var nx, ny; if (qx > 0 && qy > 0) { var L = Math.hypot(ox, oy) || 1; nx = ox / L; ny = oy / L; } else if (qx > qy) { nx = 1; ny = 0; } else { nx = 0; ny = 1; }
        nx *= px < 0 ? -1 : 1; ny *= py < 0 ? -1 : 1;
        dx = -nx * slope; dy = -ny * slope;                       // bend toward the centre: the rim magnifies what is behind it
      }
      p[k] = 128 + dx * 127; p[k + 1] = 128 + dy * 127; p[k + 2] = 128; p[k + 3] = 255;
    }
    x.putImageData(im, 0, 0); return c.toDataURL();
  }
  function gFilter(el) {
    var r = el.getBoundingClientRect(), w = Math.max(8, Math.round(r.width)), h = Math.max(8, Math.round(r.height));
    var cs = getComputedStyle(el), rad = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, w / 2, h / 2), bez = Math.min(h * .5, Math.max(10, Math.min(w, h) * .38));
    var key = w + 'x' + h + 'r' + Math.round(rad); if (el.__glk === key) return; el.__glk = key;
    if (!gHost) { gHost = document.createElementNS(gNS, 'svg'); gHost.setAttribute('width', '0'); gHost.setAttribute('height', '0'); gHost.setAttribute('aria-hidden', 'true'); gHost.style.position = 'absolute'; document.body.appendChild(gHost); }
    var id = el.__glid || (el.__glid = 'lg' + (++gSeq)), old = document.getElementById(id); if (old) old.remove();
    var S = Math.round(Math.min(46, h * .55));
    var f = document.createElementNS(gNS, 'filter'); f.setAttribute('id', id); f.setAttribute('x', '0'); f.setAttribute('y', '0'); f.setAttribute('width', w); f.setAttribute('height', h);
    f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('primitiveUnits', 'userSpaceOnUse'); f.setAttribute('color-interpolation-filters', 'sRGB');
    f.innerHTML = '<feImage href="' + gMap(w, h, rad, bez) + '" x="0" y="0" width="' + w + '" height="' + h + '" result="m"/>' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="b"/>' +
      // three passes with slightly different strength = gentle chromatic dispersion at the rim
      '<feDisplacementMap in="b" in2="m" scale="' + S + '" xChannelSelector="R" yChannelSelector="G" result="dr"/>' +
      '<feDisplacementMap in="b" in2="m" scale="' + (S * .94).toFixed(1) + '" xChannelSelector="R" yChannelSelector="G" result="dg"/>' +
      '<feDisplacementMap in="b" in2="m" scale="' + (S * .88).toFixed(1) + '" xChannelSelector="R" yChannelSelector="G" result="db"/>' +
      '<feColorMatrix in="dr" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/>' +
      '<feColorMatrix in="dg" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/>' +
      '<feColorMatrix in="db" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="bb"/>' +
      '<feComposite in="r" in2="g" operator="arithmetic" k2="1" k3="1" result="rg"/><feComposite in="rg" in2="bb" operator="arithmetic" k2="1" k3="1"/>';
    gHost.appendChild(f);
    el.style.setProperty('--lg', 'url(#' + id + ')');
  }
  function glassSync() {
    var mode = D.getAttribute('data-gl'), liquid = mode === 'liquid' && liquidOK;
    D.classList.toggle('gl-liquid-on', liquid);
    if (!liquid) return;
    if (!gRO) gRO = new ResizeObserver(function (es) { es.forEach(function (e) { if (D.classList.contains('gl-liquid-on')) gFilter(e.target); }); });
    document.querySelectorAll(GSEL).forEach(function (el) { if (gTrack.indexOf(el) < 0) { gTrack.push(el); gRO.observe(el); } gFilter(el); });
  }

  // safety net for smooth reveals: anything marked to reveal gets revealed when seen, even if the site's own observer missed it
  function revealNet() {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.rv').forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '14% 0px 14% 0px' });
    document.querySelectorAll('.rv').forEach(function (e) { io.observe(e); });
  }

  /* keep arrows on the same line as the word before them (no lone "→" on a new line) */
  function glueArrows() {
    var isArrowEl = function (n) { return n && n.nodeType === 1 && (n.classList.contains('ar') || n.classList.contains('go') || /^svg$/i.test(n.tagName) || /^[→›»↗]$/.test((n.textContent || '').trim())); };
    document.querySelectorAll('a,button,.btn,h3,h4,p,li,span.go').forEach(function (el) {
      if (el.querySelector(':scope > .nw')) return;
      if (/flex|grid/.test(getComputedStyle(el).display)) return;   // flex rows already keep their arrow beside the label
      var kids = [].slice.call(el.childNodes).filter(function (n) { return !(n.nodeType === 3 && !n.textContent.trim()); });
      var last = kids[kids.length - 1], prev = kids[kids.length - 2];
      if (isArrowEl(last) && prev && prev.nodeType === 3) {
        var m = prev.textContent.match(/^([\s\S]*?)(\S+)(\s*)$/); if (!m) return;
        var w = document.createElement('span'); w.className = 'nw'; prev.textContent = m[1];
        w.appendChild(document.createTextNode(m[2] + (m[3] ? '\u00a0' : ''))); el.insertBefore(w, last); w.appendChild(last);
      } else if (last && last.nodeType === 3) {
        var t = last.textContent, m2 = t.match(/^([\s\S]*?)(\S+\s*[→↗›])(\s*)$/);
        if (m2) { var w2 = document.createElement('span'); w2.className = 'nw'; w2.textContent = m2[2].replace(/\s+/, '\u00a0'); last.textContent = m2[1]; el.insertBefore(w2, last.nextSibling); }
      }
    });
  }


  /* Deepak hero: restore seam and tilt both read the cursor; on touch they play on their own */
  function spotSetup() {
    var L = document.querySelector('.ch .loupe'); if (!L || L.querySelector('.rs-c')) return;
    var src = L.querySelector('img'); if (!src) return;
    var c = src.cloneNode(); c.className = 'rs-c'; c.alt = ''; c.setAttribute('aria-hidden', 'true'); c.removeAttribute('loading'); L.appendChild(c);
    var seam = document.createElement('i'); seam.className = 'rs-s'; seam.setAttribute('aria-hidden', 'true'); L.appendChild(seam);
    L.classList.add('auto');
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    L.addEventListener('pointerenter', function () { L.classList.remove('auto'); });
    L.addEventListener('pointerleave', function () { L.classList.add('auto'); L.style.removeProperty('--tx'); L.style.removeProperty('--ty'); });
    L.addEventListener('pointermove', function (e) { var r = L.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      L.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); L.style.setProperty('--lx', (x * 120 - 10).toFixed(1) + '%'); L.style.setProperty('--tx', (x - .5).toFixed(3)); L.style.setProperty('--ty', (y - .5).toFixed(3)); }, { passive: true });
  }
  // swap text arrows inside circles for a centred SVG arrow
  function svgArrows() {
    var A = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6.5 18.5 12 13 17.5"/></svg>';
    document.querySelectorAll('.ar,.go').forEach(function (e) { if (!e.querySelector('svg') && /^\s*[→›]\s*$/.test(e.textContent)) e.innerHTML = A; });
  }
  // company pages: map tag drops the repeated company name ("Ferrous Engineering · Tadali" -> "Tadali")
  function mapTags() { document.querySelectorAll('.cc .open, .con .open').forEach(function (a) { var t = a.firstChild; if (t && t.nodeType === 3 && t.textContent.indexOf('·') > -1) t.textContent = t.textContent.split('·').pop().trim(); });
    if (/claudeusercontent|claude\.ai/.test(location.hostname)) document.querySelectorAll('iframe[data-msrc],iframe[src*="google.com/maps"]').forEach(function (f) { var d = document.createElement('div'); d.className = 'mapph'; d.innerHTML = '<i></i><small>Live map loads on ferrous.co.in</small>'; f.replaceWith(d); });
    if (!document.querySelector('.ch')) return; document.querySelectorAll('.k-map .tag').forEach(function (t) { var i = t.querySelector('i'), txt = t.textContent; if (txt.indexOf('·') > -1) { t.textContent = txt.split('·').pop().trim(); if (i) t.insertBefore(i, t.firstChild); } }); }
  // Stage hero: three key facts under the product (taken from each company's own page)
  var FACTS = { fe: [['1,70,000', 'sq ft at Tadali'], ['15 T', 'heaviest jobs'], ['100+', 'rotary air locks']], de: [['1995', 'serving power plants'], ['30+ yrs', 'of restorations'], ['Pinaka', 'defence components']], fapl: [['18 m', 'maximum reach'], ['60%', 'less loading time'], ['24×7', 'ground tested']] };
  function facts() { var m = document.querySelector('main[data-view]'), v = m && m.getAttribute('data-view'), w = document.querySelector('.ch>.wrap>div:first-child'); if (!FACTS[v] || !w || document.querySelector('.ch .facts')) return;
    var f = document.createElement('div'); f.className = 'facts'; f.innerHTML = FACTS[v].map(function (x) { return '<span><b>' + x[0] + '</b>' + x[1] + '</span>'; }).join(''); w.appendChild(f); }

  // the same finishing touches for a copy of another company's hero (used by onward.js)
  window.__heroFix = function (r, v) { var w = r.querySelector('.wrap>div:first-child'), k = r.querySelector('.kick'), l = r.querySelector('.loc'); if (FACTS[v] && w && !r.querySelector('.facts')) { var f = document.createElement('div'); f.className = 'facts'; f.innerHTML = FACTS[v].map(function (x) { return '<span><b>' + x[0] + '</b>' + x[1] + '</span>'; }).join(''); w.appendChild(f); }
    if (k && l && !k.parentNode.classList.contains('metarow')) { var q = document.createElement('div'); q.className = 'metarow'; k.parentNode.insertBefore(q, k); q.appendChild(k); q.appendChild(l); } r.querySelectorAll('.red-word').forEach(function (x) { x.classList.add('heat-on'); }); };

  // phone menu: a live status strip, socials, and per-item stagger indices for the entrance
  function menuPlus() { var m = document.getElementById('mnav'); if (!m || m.__plus) return; m.__plus = 1;
    var fs = document.querySelector('.fsoc'); if (fs) { var so = document.createElement('div'); so.className = 'msoc'; so.innerHTML = fs.innerHTML; m.appendChild(so); }
    var i = 0; [].forEach.call(m.children, function (c) { if (c.classList.contains('mc') || c.classList.contains('ml') || c.classList.contains('qa') || c.classList.contains('msoc')) [].forEach.call(c.children, function (k) { k.style.setProperty('--i', i++); }); else c.style.setProperty('--i', i++); });
  }

  // ideas: forge-heat words, molten scroll gauge, haptic taps
  function ideas2() {
    document.addEventListener('pointerdown', function (e) { var b = e.target.closest && e.target.closest('.btn'); if (!b || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var r = b.getBoundingClientRect(), s = document.createElement('i'); s.className = 'rp'; s.style.setProperty('--rx', (e.clientX - r.left) + 'px'); s.style.setProperty('--ry', (e.clientY - r.top) + 'px');
      if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; b.appendChild(s); setTimeout(function () { s.remove(); }, 650); }, { passive: true });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('heat-on'); io.unobserve(e.target); } }); }, { threshold: .6 });
    document.querySelectorAll('.red-word').forEach(function (w) { io.observe(w); });
    var nav = document.querySelector('.nav'); if (nav && !nav.querySelector('.ngauge')) { var g = document.createElement('i'); g.className = 'ngauge'; g.setAttribute('aria-hidden', 'true'); nav.appendChild(g);
      var q = 0, f = function () { q = 0; var h = (window.__pg ? __pg.height() : document.documentElement.scrollHeight) - innerHeight; g.style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h) : 0); };
      addEventListener('scroll', function () { if (!q) { q = 1; requestAnimationFrame(f); } }, { passive: true }); f(); }
    document.addEventListener('pointerdown', function (e) { if (!D.classList.contains('u-haptic') || e.pointerType !== 'touch' || !navigator.vibrate) return;
      if (e.target.closest('a,button,.btn,[role=button]')) try { navigator.vibrate(8); } catch (x) {} }, { passive: true });
  }

  // nav wordmark shows once the page's own big wordmark has scrolled under the bar
  function ideas3() { var H = document.documentElement; if (document.querySelector('.u-railn')) return; var secs = [].slice.call(document.querySelectorAll('section[id]')).filter(function (s) { return s.offsetHeight > 200; }); if (secs.length < 3) return;
    var n = document.createElement('nav'); n.className = 'u-railn'; n.setAttribute('aria-hidden', 'true');
    secs.forEach(function (s) { var a = document.createElement('a'); a.href = '#' + s.id; a.tabIndex = -1; var h = s.querySelector('h2,h1'); a.innerHTML = '<span>' + ((h && h.textContent.trim().split(/\s+/).slice(0, 2).join(' ')) || s.id) + '</span><i></i>'; n.appendChild(a); });
    document.body.appendChild(n); var as = n.querySelectorAll('a');
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var i = secs.indexOf(e.target); as.forEach(function (a, j) { a.classList.toggle('on', i === j); }); } }); }, { rootMargin: '-45% 0px -50% 0px' }); secs.forEach(function (s) { io.observe(s); }); }
    void H; }
  function brandGate() { var big = document.querySelector('.ch .lgx') || document.querySelector('.hero .chrome'); var nav = document.querySelector('.nav'); if (!big || !nav) return;
    D._bg = 1; D.classList.add(D.getAttribute('data-mv') === '1' ? 'bg2' : 'brand-gate'); var q = 0;
    var f = function () { q = 0; var b = big.getBoundingClientRect(), n = nav.getBoundingClientRect(); D.classList.toggle('brand-on', b.bottom < n.bottom + 4); };
    addEventListener('scroll', function () { if (!q) { q = 1; requestAnimationFrame(f); } }, { passive: true }); addEventListener('resize', f); f(); }

  // nav company chips: each widens to its full name (measured at the moment it opens) and pushes the rest along
  function chipNav() { var box = document.querySelector('.nav .chips'), nav = document.querySelector('.nav'); if (!box || !nav) return;
    var mq = matchMedia('(hover: hover) and (min-width: 1001px)');
    var chips = [].slice.call(box.querySelectorAll('.chip')), cur = null, tOpen = 0, tClose = 0, lock = 0;
    function shut(c) { var b = c.querySelector(':scope>b'); var w = b ? b.offsetWidth + 2 : 0; if (w > 4) c.style.width = w + 'px'; }
    function full(c) { var now = c.getBoundingClientRect().width; c.style.transition = 'none'; c.style.width = 'auto'; var f = c.scrollWidth + 2; c.style.width = now + 'px'; void c.offsetWidth; c.style.transition = ''; return f; }
    function setup() { var on = mq.matches; box.classList.toggle('cx', on); if (!on) { chips.forEach(function (c) { c.style.width = ''; c.classList.remove('open'); }); cur = null; return; } chips.forEach(function (c) { if (c !== cur) shut(c); }); }
    function room(need) { nav.classList.remove('tight'); var menu = nav.querySelector('.menu'), br = nav.querySelector('.brand'); if (!menu) return;
      var free = menu.getBoundingClientRect().left - (br ? br.getBoundingClientRect().right : 0) - 24; if (need <= free) return;
      var lns = menu.querySelectorAll('.ln').length || 1, cut = Math.min(5, Math.ceil((need - free) / lns / 2) + 1); nav.style.setProperty('--lnp', Math.max(3, 9 - cut) + 'px'); nav.classList.add('tight'); }
    function set(c) { if (c === cur || !mq.matches) return; var prev = cur; cur = c;
      if (prev) { prev.classList.remove('open'); shut(prev); }
      if (c) { var b = c.querySelector(':scope>b'), f = full(c); c.classList.add('open'); c.style.width = f + 'px'; room(f - (b ? b.offsetWidth + 2 : 40)); } else nav.classList.remove('tight');
      lock = performance.now() + 900; }
    chips.forEach(function (c) {
      c.addEventListener('pointerenter', function () { if (!mq.matches) return; clearTimeout(tClose); clearTimeout(tOpen); var wait = cur ? Math.max(340, lock - performance.now()) : 150; tOpen = setTimeout(function () { if (c.matches(':hover')) set(c); }, wait); });
      c.addEventListener('focus', function () { set(c); }); c.addEventListener('blur', function () { tClose = setTimeout(function () { set(null); }, 200); });
    });
    box.addEventListener('pointerleave', function () { clearTimeout(tOpen); tClose = setTimeout(function () { set(null); }, 520); });
    setup(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(setup);
    if (window.ResizeObserver) new ResizeObserver(function () { if (!cur) setup(); }).observe(box); mq.addEventListener && mq.addEventListener('change', setup); addEventListener('load', setup);
  }
  function metaRow() { var k = document.querySelector('.ch .kick'), l = document.querySelector('.ch .loc'); if (!k || !l || k.parentNode.classList.contains('metarow')) return;
    var r = document.createElement('div'); r.className = 'metarow'; k.parentNode.insertBefore(r, k); r.appendChild(k); r.appendChild(l); }


  // Cursor-lit edges: card borders pick up a warm light from the cursor as it passes near them
  function edges() {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    document.querySelectorAll('.card').forEach(function (c) { if (!c.querySelector(':scope > .u-e')) { var e = document.createElement('i'); e.className = 'u-e'; e.setAttribute('aria-hidden', 'true'); c.appendChild(e); } });
    var x = -999, y = -999, q = false, run = function () { q = false; if (!D.classList.contains('u-edge')) return;
      document.querySelectorAll('.card').forEach(function (c) { var r = c.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
        c.style.setProperty('--ex', (x - r.left).toFixed(0) + 'px'); c.style.setProperty('--ey', (y - r.top).toFixed(0) + 'px'); }); };
    addEventListener('pointermove', function (e) { x = e.clientX; y = e.clientY; if (!q) { q = true; requestAnimationFrame(run); } }, { passive: true });
    addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(run); } }, { passive: true });
  }
  // Weld sparks: pressing a red button throws a small, quick burst of sparks from the press point
  function sparks() {
    var cv = null, ctx = null, P = [], raf = 0;
    function frame() {
      ctx.clearRect(0, 0, cv.width, cv.height); var d = devicePixelRatio || 1;
      P = P.filter(function (p) { p.t += 1; p.vy += .18; p.x += p.vx; p.y += p.vy; p.vx *= .985; var a = 1 - p.t / p.L; if (a <= 0) return false;
        ctx.strokeStyle = isLight() ? 'rgba(' + (200 + 30 * a | 0) + ',' + (40 + 70 * a | 0) + ',' + (14 + 20 * a | 0) + ',' + a.toFixed(3) + ')' : 'rgba(255,' + (150 + 100 * a | 0) + ',' + (60 + 120 * a * a | 0) + ',' + a.toFixed(3) + ')'; ctx.lineWidth = 1.4 * d;
        ctx.beginPath(); ctx.moveTo(p.x * d, p.y * d); ctx.lineTo((p.x - p.vx * 2.2) * d, (p.y - p.vy * 2.2) * d); ctx.stroke(); return true; });
      if (P.length) raf = requestAnimationFrame(frame); else { raf = 0; cv.style.display = 'none'; }
    }
    document.addEventListener('pointerdown', function (e) {
      if (!D.classList.contains('u-spark') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var b = e.target.closest && e.target.closest('.btn-p'); if (!b) return;
      if (!cv) { cv = document.createElement('canvas'); cv.className = 'u-sp'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv); ctx = cv.getContext('2d'); }
      var d = devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; cv.style.display = 'block';
      for (var i = 0; i < 22; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * 2.6, v = 2.5 + Math.random() * 4.5; P.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, L: 18 + Math.random() * 18 }); }
      if (!raf) raf = requestAnimationFrame(frame);
    }, { passive: true });
  }
  // 4. Magnetic buttons: red buttons lean a few pixels toward a nearby cursor, then settle back
  function magnets() {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var bs = [], q = false, x = 0, y = 0;
    var run = function () { q = false; var on = D.classList.contains('u-mag');
      if (!bs.length) bs = [].slice.call(document.querySelectorAll('.btn-p'));
      bs.forEach(function (b) { if (!on) { b.style.translate = ''; return; } var r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = x - cx, dy = y - cy, d = Math.hypot(dx / (r.width / 2 + 60), dy / (r.height / 2 + 60));
        if (d < 1) { var k = (1 - d) * .22; b.style.translate = (dx * k).toFixed(1) + 'px ' + (dy * k * .8).toFixed(1) + 'px'; } else b.style.translate = ''; }); };
    addEventListener('pointermove', function (e) { x = e.clientX; y = e.clientY; if (!q) { q = true; requestAnimationFrame(run); } }, { passive: true });
  }
  // 5. Quick jump: Ctrl/Cmd + K (or "/") opens a small search of every page and section
  function quickJump() {
    var items = [], seen = {};
    document.querySelectorAll('.menu a,.mnav a,.foot a').forEach(function (a) {
      var h = a.getAttribute('href'), t = (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim();
      if (!h || /^(tel|mailto|https?):/.test(h) || !t || t.length > 40 || seen[h + t]) return; seen[h + t] = 1; items.push({ h: h, t: t });
    });
    var box = null, inp, list, sel = 0, shown = [];
    function draw() { list.innerHTML = shown.map(function (it, i) { return '<a href="' + it.h + '" class="' + (i === sel ? 'on' : '') + '">' + it.t + '<span>' + it.h.replace(/^\.\.\//, '').replace('index.html', '') + '</span></a>'; }).join('') || '<p>No match</p>'; }
    function filter() { var q = inp.value.toLowerCase(); shown = items.filter(function (it) { return it.t.toLowerCase().indexOf(q) > -1; }).slice(0, 8); sel = 0; draw(); }
    function open() { if (!D.classList.contains('u-jump')) return; if (!box) { box = document.createElement('div'); box.className = 'u-k'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Quick jump');
        box.innerHTML = '<div class="u-kp"><input type="search" placeholder="Jump to a company, section or page" aria-label="Search the site"><div class="u-kl"></div><div class="u-kh">↑ ↓ to move · Enter to go · Esc to close</div></div>';
        document.body.appendChild(box); inp = box.querySelector('input'); list = box.querySelector('.u-kl');
        inp.addEventListener('input', filter); box.addEventListener('click', function (e) { if (e.target === box) close(); });
        inp.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { sel = Math.min(shown.length - 1, sel + 1); draw(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); } else if (e.key === 'Enter' && shown[sel]) { var a = list.querySelectorAll('a')[sel]; close(); a.click(); } else if (e.key === 'Escape') close(); }); }
      box.classList.add('on'); inp.value = ''; filter(); setTimeout(function () { inp.focus(); }, 30); }
    function close() { if (box) box.classList.remove('on'); }
    document.addEventListener('keydown', function (e) { var t = e.target; if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(t.tagName) && !t.isContentEditable)) { if (D.classList.contains('u-jump')) { e.preventDefault(); open(); } } });
  }
  // 6. Footer sheen: the big FERROUS wordmark in the footer catches a band of light that moves with your scroll
  function sheen() {
    var w = document.querySelector('.foot .fw'), img = w && w.querySelector('img'); if (!w || !img) return;
    var set = function () { if (img.currentSrc || img.src) w.style.setProperty('--wm', 'url("' + (img.currentSrc || img.src) + '")'); };
    img.complete ? set() : img.addEventListener('load', set);
    var box = function () { w.style.setProperty('--fwl', img.offsetLeft + 'px'); w.style.setProperty('--fwt', img.offsetTop + 'px'); w.style.setProperty('--fww', img.offsetWidth + 'px'); w.style.setProperty('--fwh', img.offsetHeight + 'px'); };
    img.complete ? box() : img.addEventListener('load', box); addEventListener('resize', box);
    /* one slow band of light over the polished letters when they come into view, then again now and then. It is painted through the letters themselves (canvas), so it can never show outside them */
    if (w.querySelector('.fwl') || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    var c = document.createElement('canvas'), x = c.getContext('2d'); if (!x) return; c.className = 'fwl'; c.setAttribute('aria-hidden', 'true'); w.appendChild(c);
    var on = false, live = false, t0 = 0, SW = 2300, GAP = 5200, tm = 0;
    var frame = function () { var u = (performance.now() - t0) / SW, W = img.offsetWidth, H = img.offsetHeight, d = Math.min(2, window.devicePixelRatio || 1); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over';
      if (u >= 1 || !on || !W || !img.naturalWidth) { x.clearRect(0, 0, c.width, c.height); live = false; c.style.opacity = 0; if (on) { clearTimeout(tm); tm = setTimeout(go, GAP); } return; }
      var cw = Math.round(W * d), ch = Math.round(H * d); if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; } x.clearRect(0, 0, cw, ch); x.drawImage(img, 0, 0, cw, ch); x.globalCompositeOperation = 'source-in';
      var e = u * u * (3 - 2 * u), b = Math.max(cw * .2, ch * 1.6), sk = ch * .34, m = -b - sk + e * (cw + 2 * b + 2 * sk), light = D.getAttribute('data-theme') === 'light', g = x.createLinearGradient(m - b, 0, m + b, 0), k = light ? '255,255,255' : '255,238,224';
      g.addColorStop(0, 'rgba(' + k + ',0)'); g.addColorStop(.28, 'rgba(' + k + ',.10)'); g.addColorStop(.44, 'rgba(' + k + ',.38)'); g.addColorStop(.5, 'rgba(255,255,255,' + (light ? .8 : .95) + ')'); g.addColorStop(.56, 'rgba(' + (light ? k : '255,214,184') + ',.40)'); g.addColorStop(.74, 'rgba(' + (light ? k : '255,150,96') + ',.12)'); g.addColorStop(1, 'rgba(' + k + ',0)');
      x.transform(1, 0, -.34, 1, ch * .17, 0); x.fillStyle = g; x.fillRect(-cw, 0, cw * 3, ch); c.style.opacity = 1; requestAnimationFrame(frame); };
    function go() { if (live || !on) return; live = true; t0 = performance.now(); requestAnimationFrame(frame); }
    new IntersectionObserver(function (e) { on = e[0].isIntersecting; clearTimeout(tm); if (on) tm = setTimeout(go, 250); }, { threshold: .55 }).observe(w);
  }

  // nav turns into a pill only after a little scrolling
  function scr() { var y = window.scrollY || 0, on = D.classList.contains('gl-scr'); D.classList.toggle('gl-scr', D.getAttribute('data-mv') === '1' ? (on ? y > 24 : y > 72) : y > 60); }   // v2: separate on and off points, so it never flickers around one line
  addEventListener('scroll', scr, { passive: true });
  /* ---------- light / dark theme (default dark) ---------- */
  var INV = ['0cbd82dc994d5d', '612337037a81be', '69a42cd837ee5f', '798e32209fc6ab', '93ef8baf9ea5d5', '9bea3325d0d9df', 'cf56a290bf5c6e', 'dab927a7019fdb', 'dabd0fdbf95242', 'df0199fe9f9108', 'eb4bf6e9524437'];
  /* light theme: swap dark-backdrop renders for cut-out versions (only fetched in light mode) */
  var LSWAP = ['4e4bd4e9b0b3ab', 'df2429aa29e418', '2c57ebb5862167', 'bb4bc0affac10f',
    /* client logos with white lettering on transparency: graphite lettering in light */
    /* gunmetal ring (nav mark, hero fallback) */ '7432452909df81', '6108a342015e0d',
    '1ab807230f59aa', 'eefac1d1f260ce', '1feb9d5ddae134', 'f98702634bd4d6', '812e910247d398', '9560dbfe8303b5', 'b5e572cb64174c', 'e7b8d08b5477ab', '4857393460cbd9', 'b528bb23eabfaf',
    /* company logos: supplied black + grey artwork for light */ '1c8f61d1952f26', '491336e30561fa', 'ffab106d6046de'];
  var XO = function (n) { return document.documentElement.getAttribute('data-x-' + n) === 'off'; };   // sandbox switches; never set on the live site
  var XG = { logo: ['1ab807230f59aa', 'eefac1d1f260ce', '1feb9d5ddae134', 'f98702634bd4d6', '812e910247d398', '9560dbfe8303b5', 'b5e572cb64174c', 'e7b8d08b5477ab', '4857393460cbd9', 'b528bb23eabfaf'], ring: ['7432452909df81', '6108a342015e0d'], ba: ['2c57ebb5862167', 'df2429aa29e418'] };
  function xgroup(h) { for (var n in XG) if (XG[n].indexOf(h) > -1) return n; return ''; }
  function swapImg(i, L) { var s = i.getAttribute('src') || '', o = i.dataset.osrc || s;
    for (var k = 0; k < LSWAP.length; k++) { var h = LSWAP[k], m = o.match(new RegExp(h + '\\.(webp|png)'));
      if (!m) continue; var n = xgroup(h), want = !L || (n && n !== 'ba' && XO(n)) ? o : o.replace(m[0], h + (n === 'ba' ? (XO('ba') ? '-l0' : '-l2') : '-l') + '.webp');
      if (want !== s) { i.dataset.osrc = o; i.setAttribute('src', want); } return; } }
  function swapMedia(root) { var L = isLight(); (root && root.querySelectorAll ? root : document).querySelectorAll('img').forEach(function (i) { swapImg(i, L); }); }
  function swapMediaOld() { var L = isLight(); document.querySelectorAll('img').forEach(function (i) { var s = i.getAttribute('src') || ''; for (var k = 0; k < LSWAP.length; k++) { var h = LSWAP[k];
      if (L && s.indexOf(h + '.webp') > -1) { i.setAttribute('src', s.replace(h + '.webp', h + '-l.webp')); return; }
      if (!L && s.indexOf(h + '-l.webp') > -1) { i.setAttribute('src', s.replace(h + '-l.webp', h + '.webp')); return; } } }); }
  window.addEventListener('fg-theme', swapMedia);
  function isLight() { return document.documentElement.getAttribute('data-theme') === 'light'; }
  function markInv(root) { if (!isLight()) return; swapMedia(root); (root || document).querySelectorAll('img').forEach(function (i) { var s = i.getAttribute('src') || ''; for (var k = 0; k < INV.length; k++) if (s.indexOf(INV[k]) > -1) { i.classList.add('lt-inv'); return; } }); }
  function lightCss(cb) { var e = document.getElementById('lightcss'); if (e) { if (e.sheet) cb(); else e.addEventListener('load', cb, { once: true }); return; }
    var l = document.querySelector('[data-href*="light.css"]'); if (!l) return; e = document.createElement('link'); e.rel = 'stylesheet'; e.id = 'lightcss'; e.href = new URL(l.getAttribute('data-href'), location.href).href; e.onload = cb; document.head.appendChild(e); }
  var SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><g class="th-sun"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></g><path class="th-moon" d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8z"/></svg>';
  function themeUi() { var H = document.documentElement;
    function label(b) { var l = isLight(); b.setAttribute('aria-label', l ? 'Switch to dark mode' : 'Switch to light mode'); b.setAttribute('aria-pressed', l ? 'true' : 'false'); var t = b.querySelector('.th-t'); if (t) t.textContent = l ? 'Dark mode' : 'Light mode'; }
    function apply(light) { if (light) H.setAttribute('data-theme', 'light'); else H.removeAttribute('data-theme'); try { localStorage.setItem('fg-theme', light ? 'light' : 'dark'); } catch (e) {} try { window.name = (window.name || '').replace(/;?fg-theme=\w+/g, '') + ';fg-theme=' + (light ? 'light' : 'dark'); } catch (e) {}
      var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', light ? '#ffffff' : '#000000');
      if (light) markInv(); document.querySelectorAll('.thm').forEach(label); window.dispatchEvent(new CustomEvent('fg-theme', { detail: light ? 'light' : 'dark' })); }
    var switching = false;
    function toggle(ev) { if (switching && !XO('tg')) return; switching = true; setTimeout(function () { switching = false; }, 1200);
      var light = !isLight(), b = ev.currentTarget, r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      if (!XO('tg')) document.querySelectorAll('.thm').forEach(function (t) { t.classList.toggle('th-go', light); t.classList.toggle('th-back', !light); });   // instant icon feedback
      var go = function () { var red = matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!document.startViewTransition || red) { apply(light); return; }
        H.classList.add('thm-vt'); var t = document.startViewTransition(function () { apply(light); });
        t.ready.then(function () { var R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)); H.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)'] }, { duration: 700, easing: 'cubic-bezier(.65,0,.25,1)', pseudoElement: '::view-transition-new(root)' }); }).catch(function () {});
        t.finished.then(function () { H.classList.remove('thm-vt'); }, function () { H.classList.remove('thm-vt'); }); };
      if (light) lightCss(go); else go(); }
    function make(cls, withText) { var b = document.createElement('button'); b.type = 'button'; b.className = 'thm ' + cls; b.innerHTML = SUN + (withText ? '<span class="th-t"></span>' : ''); label(b); b.addEventListener('click', toggle); return b; }
    // warm the light stylesheet once the page is idle, so the first switch is instant (its rules are scoped, so nothing changes in dark)
    var warm = function () { if (!isLight() && !XO('tg')) lightCss(function () {}); };
    var warmLater = function () { if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 4000 }); else setTimeout(warm, 2500); };
    if (document.readyState === 'complete') warmLater(); else addEventListener('load', warmLater);
    var w = document.querySelector('.nav>.wrap'); if (w && !w.querySelector('.thm')) { var q = w.querySelector(':scope>.btn-p') || w.querySelector('.burger'); w.insertBefore(make('thm-nav'), q); }
    var mn = document.getElementById('mnav'); if (mn && !mn.querySelector('.thm')) mn.appendChild(make('thm-m', true));
    if (isLight()) { markInv(); new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.target.tagName === 'IMG') markInv(m.target.parentNode); else m.addedNodes.forEach(function (n) { if (n.querySelectorAll) markInv(n); }); }); }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] }); }
    else window.addEventListener('fg-theme', function once() { new MutationObserver(function (ms) { if (isLight()) ms.forEach(function (m) { markInv(m.target.parentNode || document); }); }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] }); window.removeEventListener('fg-theme', once); }); }
  function btnTrack() { if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    document.addEventListener('pointerover', function (e) { var b = e.target.closest && e.target.closest('.btn'); if (!b || !isLight()) return; var r = b.getBoundingClientRect(); b.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); b.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); }, { passive: true });
    document.addEventListener('pointermove', function (e) { var b = e.target.closest && e.target.closest('.btn-p'); if (!b || !isLight()) return; var r = b.getBoundingClientRect(); b.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); b.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); }, { passive: true });
    window.addEventListener('fg-theme', function () { if (!isLight()) document.querySelectorAll('.btn').forEach(function (b) { b.style.removeProperty('--mx'); b.style.removeProperty('--my'); }); }); }
  /* careers: general application gate. While roles are open, the first tap on the general form asks once
     whether one of them fits; "None of these fit" unlocks the form for the rest of the visit. */
  function genGate() {
    var sh = document.querySelector('.gq-shield'), q = document.getElementById('gqm'); if (!sh || !q) return;
    var box = sh.parentNode, fr = box.querySelector('iframe'), last = null;
    document.body.appendChild(q);   // fixed overlay must not sit inside a transformed (revealed) ancestor
    var ok = function () { box.classList.add('gq-ok'); if (sh.parentNode) sh.remove(); try { sessionStorage.setItem('fg-gq', '1'); } catch (e) {} };
    try { if (sessionStorage.getItem('fg-gq')) { ok(); return; } } catch (e) {}
    var open = function () { last = document.activeElement; q.hidden = false; document.body.classList.add('gq-open');
      requestAnimationFrame(function () { q.classList.add('on'); var a = q.querySelector('.gq-roles a'); if (a) a.focus({ preventScroll: true }); }); };
    var close = function (back) { q.classList.remove('on'); document.body.classList.remove('gq-open');
      setTimeout(function () { q.hidden = true; }, 260); if (back && last && last.focus) last.focus({ preventScroll: true }); };
    sh.addEventListener('click', open);
    q.addEventListener('click', function (e) { if (e.target.closest('[data-gq-close]')) close(true); });
    q.querySelector('.gq-go').addEventListener('click', function () { ok(); close(false); if (fr) setTimeout(function () { fr.focus(); }, 280); });
    document.addEventListener('keydown', function (e) { if (!q.hidden && e.key === 'Escape') close(true); });
    // keyboard users tabbing straight into the form get the same question
    window.addEventListener('blur', function () { setTimeout(function () { if (!box.classList.contains('gq-ok') && fr && document.activeElement === fr && q.hidden) { fr.blur(); open(); } }, 0); });
  }
  function init() { themeUi(); swapMedia(); scr(); cpReady = true; copySwap(); icons(); if (!LIVE) { if (window.__pg && __pg.shared) __pg.shared(panel); else panel(); labLight(); } btnTrack(); genGate(); revealNet(); glassSync(); glueArrows(); spotSetup(); metaRow(); facts(); mapTags(); svgArrows(); edges(); sparks(); sheen(); menuPlus(); ideas2(); brandGate(); chipNav(); ideas3(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
