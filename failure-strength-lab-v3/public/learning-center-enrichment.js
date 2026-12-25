const ENRICHED_LEARNING = {
  "Static": {
    "label": "Static Mechanics — Engineering Basis",
    "subtitle": "Material behavior, axial load paths, pipe-wall section properties, σ–ε mechanics, and ASME B31.3 design categories.",
    "helpers": [
      [
        "Material behavior",
        "elastic → plastic → fracture",
        "Static material response progresses from linear-elastic deformation through yielding and plastic strain hardening to necking and ductile rupture. Low-ductility materials exhibit minimal plastic strain before unstable crack propagation.",
        "In process piping, ductility enables stress redistribution at local discontinuities. Low-temperature service requires impact-testing verification (MDMT), toughness screening, and listed material suitability at design temperature.",
        "Evaluated under ASME B31.3 Chapter III (para. 323 material requirements, impact test exemptions) and Appendix A allowable stress tables; pressure sizing follows para. 304.",
        "ASME B31.3 Process Piping (Ch. III, App. A); Project Piping Material Specification."
      ],
      [
        "Static load path",
        "force transfer",
        "Static loads are steady or slowly applied forces transferred through the pipe wall to hangers, shoes, guides, and equipment anchors.",
        "Piping static demands include dead weight (pipe, fluid, insulation, valves), internal pressure, steady terminal loads, and support reactions. Code classification depends on whether the physical driver is force-controlled or displacement-controlled.",
        "Evaluate steady force-controlled longitudinal loads under sustained stress (para. 302.3.5 SL), pressure containment under para. 304, and imposed displacements under para. 319.",
        "ASME B31.3 (para. 301, 302.3.5, 304, 319); Project Load Case Matrix."
      ],
      [
        "Pipe-wall cross-section",
        "area & section modulus",
        "A pipe wall is an annular section: cross-sectional metal area carries axial load, section modulus (Z) governs bending stress, and minimum wall thickness governs pressure hoop containment.",
        "Corrosion allowance, mill under-tolerance (12.5% for seamless pipe), schedule selection, and weld joint efficiency (Ej) determine the effective pressure-retaining thickness.",
        "Pressure wall adequacy is checked under para. 304; axial/bending stress evaluation uses corroded section modulus and ASME B31J stress intensification factors (SIFs).",
        "ASME B31.3 para. 304; ASME B31.10 / B36.19 dimensional tables; ASME B31J."
      ],
      [
        "Stress–strain curve",
        "constitutive behavior",
        "The engineering σ–ε curve defines elastic modulus (E), yield strength (Sy), strain hardening, ultimate tensile strength (Su), and ductility to rupture compared against brittle cleavage.",
        "Understanding yielding, shakedown, self-limiting secondary strain, and brittle fracture toughness underpins allowable-stress margins in piping design.",
        "ASME B31.3 applies tabulated allowable stresses (Sh, Sc, SA) across pressure, sustained, occasional, and displacement categories rather than direct elastic-plastic curve tracing.",
        "ASME B31.3 Appendix A; Strength of Materials & Fracture Mechanics references."
      ],
      [
        "ASME B31.3 overview",
        "code categories",
        "Uniaxial σ = F/A illustrates fundamental material behavior prior to evaluating multiaxial piping code categories.",
        "A complete piping stress verification confirms pressure wall thickness, sustained weight stress (SL), occasional stress (SOL), thermal expansion range (SE), support loads, and equipment nozzle reactions.",
        "Primary clauses: para. 301 (design conditions), para. 304 (pressure design), para. 302.3.5 (SL & SA), para. 302.3.6 (SOL), para. 319 (flexibility), para. 321 (supports), para. 323 & App. A (materials/allowables).",
        "ASME B31.3 Process Piping (governing project edition); Project Piping Specification."
      ]
    ]
  },
  "Fatigue": {
    "label": "Cyclic Fatigue — Engineering Basis",
    "subtitle": "Alternating stress range (Δσ), cycle count N, weld-toe stress concentration, S–N screening limits, and B31.3 cyclic rules.",
    "helpers": [
      [
        "Stress range Δσ",
        "alternating range",
        "Fatigue crack initiation is driven by cyclic stress range Δσ rather than peak single-cycle stress. Moderate alternating stresses repeated over high cycle counts govern failure at notches and welds.",
        "Piping cyclic drivers include startup/shutdown thermal cycles, pressure pulsation, reciprocating compressor vibration, flow-induced vibration (FIV), two-phase slugging, and PSV actuation.",
        "Thermal displacement cycles are evaluated under para. 302.3.5 / 319 using the stress-range reduction factor f; high-frequency vibration and acoustic fatigue require project fatigue limits.",
        "ASME B31.3 (para. 302.3.5, 319); ASME BPVC Sec. VIII Div. 2 fatigue curves."
      ],
      [
        "Cycle count N",
        "logarithmic life",
        "S–N curves relate stress range to cycles to failure on a logarithmic N axis, making fatigue life highly sensitive to modest increases in alternating stress range.",
        "Process piping experiences low-cycle thermal/pressure transients (10²–10⁴ cycles) as well as high-cycle mechanical or acoustic vibration (>10⁷ cycles).",
        "Apply ASME B31.3 cycle reduction factors (f) for displacement stress range and escalate severe-cyclic or high-frequency vibration services to dedicated fatigue analysis.",
        "ASME B31.3 para. 302.3.5(d); Energy Institute Guidelines for Avoidance of Vibration-Induced Fatigue Failure."
      ],
      [
        "Weld toe & notch hotspots",
        "local SCF / SIF",
        "Fatigue cracks nucleate where local geometry amplifies stress range: weld toes, branch intersections, socket weld roots, sharp transitions, and corrosion pits.",
        "Small-bore connections (vents, drains, instrument taps, thermowells), pipe shoes, clamps, and welded trunnions require careful gusseting and bracing in vibrating services.",
        "Account for fitting stress intensification via ASME B31J (or project-approved Appendix D); severe-cyclic service (para. 300.2 / 305-308) imposes stricter weld examination and component limits.",
        "ASME B31.3; ASME B31J; Small-bore piping vibration bracing standards."
      ],
      [
        "S–N curve scope",
        "screening limits",
        "Generic S–N curves capture smooth or standard-detail test data and do not automatically account for mean-stress shifts, weld residual stress, corrosive environment, or multi-axial vibration.",
        "Field piping fatigue frequently involves coupled corrosion-fatigue, acoustic resonance, or socket-weld root notches requiring NDE inspection and vibration mitigation.",
        "Use S–N screening as an initial engineering indicator; detailed life assessment requires owner fatigue specifications, FEA, vibration survey data, or fracture mechanics.",
        "ASME B31.3; ASME BPVC Sec. VIII Div. 2 / API 579-1 FFS-1."
      ],
      [
        "ASME B31.3 cyclic basis",
        "fatigue categories",
        "Fatigue risk combines cyclic driver identification with local stress-raiser severity.",
        "Mitigation strategies include adding expansion loops/offsets for thermal flexibility, upgrading to butt-welded branch connections, adding vibration damping/bracing, or controlling pulsation.",
        "Applicable clauses: para. 300.2 / 301 (severe cyclic conditions), para. 302.3.5 (displacement stress range SA & factor f), para. 319.4.4 (expansion stress), and ASME B31J SIFs.",
        "ASME B31.3 Process Piping; ASME B31J; Project Vibration & Severe Cyclic Specifications."
      ]
    ]
  },
  "Stress Pt": {
    "label": "Plane Stress (2D) — Engineering Basis",
    "subtitle": "Cartesian stress notation, Cauchy tensor symmetry, sign conventions, and transformation to cylindrical pipe axes.",
    "helpers": [
      [
        "Cartesian stress state",
        "continuum mechanics",
        "A 2D stress element defines normal and shear tractions on orthogonal cut faces; component values vary with coordinate rotation while principal invariants remain unchanged.",
        "In piping analysis, global plant coordinates (N-S, E-W, Up) must be consistently transformed into local member axes (axial, in-plane, out-of-plane) when reviewing elbow and nozzle forces.",
        "ASME B31.3 evaluates cylindrical pipe stresses and code categories rather than raw Cartesian tensor entries; transform local components before applying para. 304, 302.3.5, 302.3.6, or 319.",
        "Continuum Mechanics & Stress Transformation; ASME B31.3 Process Piping."
      ],
      [
        "Normal stress σx / σy",
        "normal tractions",
        "σx and σy act perpendicular to the x- and y-cut faces respectively, depending on the selected Cartesian reference frame.",
        "Do not confuse arbitrary vertical or horizontal Cartesian stresses with pipe hoop stress (σθ) or longitudinal stress (σL) until cylindrical orientation is established.",
        "Hoop containment maps to para. 304, sustained longitudinal force/bending maps to para. 302.3.5, and restrained thermal displacement maps to para. 319.",
        "Strength of Materials; ASME B31.3 & Stress Analysis Software Coordinate Conventions."
      ],
      [
        "Shear stress τxy",
        "shear & torsion",
        "τxy acts tangentially on the cut face, paired with complementary shear τyx to maintain static moment equilibrium.",
        "In piping systems, torsional moments arise from eccentric valve weights, branch offsets, skewed guides/stops, and equipment thermal shifts.",
        "ASME B31.3 combines torsional shear (τ = Mt / 2Z) with bending stress under para. 302.3.5 and para. 319.4.4, incorporating ASME B31J SIFs where applicable.",
        "ASME B31.3 para. 319.4.4; ASME B31J."
      ],
      [
        "Tensor & sign convention",
        "axis discipline",
        "The symmetric Cauchy stress tensor cleanly tracks tensile (+) vs. compressive (−) normal stress and positive shear sense.",
        "Strict sign discipline avoids reversed reaction signs between global support load tables, local elbow coordinates, and equipment nozzle allowable tables (API 610 / NEMA SM23).",
        "Verify sign conventions in CAESAR II / AutoPIPE reports prior to comparing nozzle loads and restraint reactions against vendor limits.",
        "CAESAR II / AutoPIPE Coordinate Reference; API 610 / NEMA SM23."
      ],
      [
        "Mechanics-to-code transition",
        "axes → code check",
        "Continuum stress states provide the mechanics basis; piping engineering translates those components into cylindrical stresses and code categories.",
        "Identify the physical component (hoop, longitudinal, bending, torsion), its load driver, and the governing B31.3 stress category.",
        "Apply the governing edition of ASME B31.3 and Project Piping Specification for final allowable stress equations and SIF treatments.",
        "ASME B31.3 Process Piping (governing project edition); Project Piping Specification."
      ]
    ]
  },
  "Pipe Stress": {
    "label": "Pipe Stress Components — Engineering Basis",
    "subtitle": "Cylindrical pipe coordinates (σθ, σL, σr, τt), internal pressure design, axial/bending stress, torsional shear, and B31.3 clauses.",
    "helpers": [
      [
        "Cylindrical coordinates",
        "σθ / σL / σr / τt",
        "Pipe wall stresses are defined in cylindrical coordinates: circumferential hoop (σθ), axial/longitudinal (σL), radial through-wall (σr), and torsional shear (τt). Thin-wall theory neglects σr relative to σθ.",
        "Pipe stress analysis combines shell membrane behavior from internal pressure with beam bending, axial force, and torsion along the centerline.",
        "Pressure containment maps to para. 304; force-driven longitudinal stresses map to sustained/occasional clauses (302.3.5 / 302.3.6); displacement bending maps to para. 319.",
        "ASME B31.3 (para. 302, 304, 319); Thin-Wall Pressure Vessel Mechanics."
      ],
      [
        "Hoop stress σθ",
        "pressure wall design",
        "Internal pressure generates circumferential membrane tension approximately equal to P·D/(2t) in thin-wall cylinders—twice the closed-end longitudinal pressure tension.",
        "Hoop stress is controlled by pipe schedule, corrosion allowance, pressure-temperature flange rating, and material allowable stress; relocating pipe supports does not alter σθ.",
        "Evaluate minimum required wall thickness under ASME B31.3 para. 304.1.2 (incorporating Y-factor, weld joint factor Ej, and corrosion/erosion allowance).",
        "ASME B31.3 para. 304; ASME B36.10 / B36.19."
      ],
      [
        "Longitudinal stress σL & bending",
        "sustained / occasional / expansion",
        "Longitudinal stress combines axial pressure membrane stress, direct axial force, and bending stress (M/Z). Load origin dictates the governing code category.",
        "Dead weight, fluid/hydrotest contents, wind, seismic, and restrained thermal expansion all induce longitudinal bending; adequate wall thickness for pressure does not guarantee adequate span or nozzle behavior.",
        "Evaluate sustained gravity + pressure under para. 302.3.5 (SL ≤ Sh), occasional events under para. 302.3.6 (SOL ≤ k·Sh), and thermal bending range under para. 319 (SE ≤ SA).",
        "ASME B31.3 para. 302.3.5, 302.3.6, 319."
      ],
      [
        "Torsional shear τt",
        "twisting shear",
        "Torsional shear acts circumferentially around the pipe wall due to twisting moment Mt, distinct from hoop tension and longitudinal normal stress.",
        "Eccentric inline valves, asymmetric expansion loops, skewed lateral guides, and equipment nozzle offsets generate torsional moments.",
        "Combined with bending stress in para. 319.4.4 / 302.3.5 via √(Sb² + 4St²) using applicable B31J stress intensification factors.",
        "ASME B31.3 para. 319.4.4; ASME B31J."
      ],
      [
        "ASME B31.3 stress classification",
        "category basis",
        "Do not collapse hoop, sustained bending, occasional loads, and thermal displacement into a single generic equivalent stress check.",
        "Remediation depends on stress category: increase wall thickness for σθ, adjust support spans for sustained SL, or add layout flexibility/loops for thermal SE.",
        "Summary clauses: para. 304 (pressure), para. 302.3.5 (SL & SE), para. 302.3.6 (SOL), para. 319 (flexibility), and ASME B31J (SIFs & k-factors).",
        "ASME B31.3 Process Piping; ASME B31J; Project Piping Specification."
      ]
    ]
  },
  "Loads": {
    "label": "Load Classification — Engineering Basis",
    "subtitle": "Classify physical drivers as force-controlled vs. displacement-controlled before assigning ASME B31.3 load cases.",
    "helpers": [
      [
        "Physical driver first",
        "force vs. displacement",
        "Piping analysis distinguishes primary force-controlled loads (non-self-limiting) from secondary displacement-controlled loads (self-limiting upon yielding/flexibility).",
        "Production models segregate dead weight, pressure, thermal growth, wind, seismic, relief thrust, water hammer, slugging, settlement, and vibration into distinct load cases.",
        "Map pressure to para. 304, weight/pressure sustained effects to para. 302.3.5 (SL), transient events to para. 302.3.6 (SOL), and thermal/settlement growth to para. 319 (SE).",
        "ASME B31.3 para. 301, 302.3.5, 302.3.6, 304, 319, 321."
      ],
      [
        "Weight and pressure",
        "sustained / pressure",
        "Both weight and internal pressure are sustained continuous loads, but pressure governs circumferential wall thickness while weight governs support reactions and span bending.",
        "Heavy insulated or liquid-filled spans can exceed sustained bending limits even at low pressure, whereas compact high-pressure spools are wall-thickness governed.",
        "Verify wall design under para. 304 and sustained stress (SL = longitudinal pressure + weight bending) under para. 302.3.5 in both operating and hydrotest cases.",
        "ASME B31.3 para. 302.3.5, 304, 345 (leak/hydrotest)."
      ],
      [
        "Thermal expansion",
        "displacement-controlled",
        "Thermal expansion creates free axial displacement (ΔL) first; stresses and reactions arise only where supports, anchors, or nozzles restrain movement.",
        "Guide gaps, friction coefficients, spring hangers, expansion loops, and nozzle stiffness dictate whether thermal movement is absorbed flexibly or concentrated at equipment terminals.",
        "Evaluate thermal displacement range under para. 319 flexibility rules and para. 302.3.5 displacement stress limits (SE ≤ SA); do not classify thermal bending as sustained load.",
        "ASME B31.3 para. 319, 302.3.5(d); Project Flexibility Criteria."
      ],
      [
        "Occasional & settlement loads",
        "occasional vs. imposed",
        "Wind, seismic inertia, PSV relief thrust, and water hammer are short-duration occasional force loads; foundation/tank settlement is imposed boundary displacement.",
        "Pipe-rack lines often govern on wind/seismic occasional checks, whereas tank-connected piping can govern on differential settlement and nozzle allowable limits.",
        "Evaluate force-type events under para. 302.3.6 (SOL ≤ k·Sh, with dynamic load factors where applicable) and settlement displacements under para. 301.8 / 319.",
        "ASME B31.3 para. 301.8, 302.3.6, 319; ASCE 7 wind/seismic basis."
      ],
      [
        "ASME B31.3 load-case matrix",
        "code combinations",
        "The same stress magnitude has completely different failure consequences depending on whether its origin is sustained gravity, occasional dynamic force, or self-limiting thermal growth.",
        "Standard stress reports verify W+P (sustained), W+P+T (operating displacements/loads), T (expansion range), and W+P+Occasional (wind/seismic/PSV) independently.",
        "Reference clauses: para. 301 (design loads), para. 304 (pressure), para. 302.3.5 (SL/SE), para. 302.3.6 (SOL), para. 319 (flexibility), para. 321 (supports), App. A & ASME B31J.",
        "ASME B31.3 Process Piping; CAESAR II / AutoPIPE Load Combination Standards."
      ]
    ]
  },
  "Expansion": {
    "label": "Pipe Thermal Expansion — Engineering Basis",
    "subtitle": "Free thermal expansion (ΔL), restrained thermal reactions, support boundary conditions, Poisson axial strain, and para. 319 checks.",
    "helpers": [
      [
        "Free thermal growth",
        "ΔL = α·L·ΔT",
        "Unrestrained piping undergoes free axial elongation ΔL = α·L·ΔT without inducing primary thermal stress.",
        "Plant piping routes offsets, U-loops, and Z-bends with guides and spring supports to direct free travel safely without exceeding rack clearances or shoe lengths.",
        "Thermal expansion coefficients follow ASME B31.3 Appendix C; para. 319 governs layout flexibility and displacement evaluation.",
        "ASME B31.3 para. 319 & Appendix C."
      ],
      [
        "Restrained expansion",
        "secondary stress",
        "When anchors, line stops, friction, or stiff nozzles resist thermal travel, displacement turns into secondary bending stress and restraint reaction loads.",
        "Adequate wall thickness for pressure does not protect rotating equipment nozzles (pumps, turbines, compressors) from excessive restrained thermal loads.",
        "Evaluate restrained thermal displacement under para. 319 and para. 302.3.5 displacement stress range (SE ≤ SA), while checking nozzle loads against API 610 / NEMA SM23.",
        "ASME B31.3 para. 319, 302.3.5; API 610, API 617, NEMA SM23."
      ],
      [
        "Guides, anchors, and springs",
        "restraint behavior",
        "Anchors fix all degrees of freedom; line stops block axial travel; guides control lateral movement while permitting axial slip; spring hangers carry gravity loads through vertical thermal travel.",
        "Properly placed guides direct thermal growth into expansion loops without buckling; poorly placed anchors or closed guide gaps trap thermal strain against equipment nozzles.",
        "Support functions and hot/cold travel checks map to para. 319 flexibility and para. 321 support criteria (accounting for friction and nonlinear gaps).",
        "ASME B31.3 para. 319, 321; MSS SP-58 / SP-69."
      ],
      [
        "Pressure axial elongation",
        "Poisson axial strain",
        "Internal pressure creates straight-pipe axial elongation εL,p = (SL − νSH)/E via closed-end tension and Poisson contraction, independent of temperature change ΔT.",
        "In high-pressure restrained runs or stiff compressor manifolds, pressure axial strain and Bourdon elbow opening can add measurable reactions in operating cases.",
        "Wall design remains under para. 304; pressure-extension displacement/reaction effects are included in operating and sustained load cases per software pressure-stiffening settings.",
        "ASME B31.3 para. 304; CAESAR II / AutoPIPE Pressure Extension Basis."
      ],
      [
        "ASME B31.3 expansion basis",
        "displacement range",
        "Code expansion stress (SE) evaluates the full cyclic displacement range (e.g., ambient to operating, or minimum to maximum temperature), not a single hot snapshot.",
        "Stress reports check expansion stress ratio (SE/SA), operating thermal movements, spring load variability, support lift-off, and cold/hot nozzle reactions separately from sustained SL.",
        "Primary clauses: para. 301 (design temperatures), para. 302.3.5 (SA & f), para. 319 (flexibility & 319.4.4 SE), para. 321 (supports), App. C, and ASME B31J.",
        "ASME B31.3 Process Piping; ASME B31J; Project Stress Specification."
      ]
    ]
  },
  "Bourdon": {
    "label": "Bourdon Effect — Engineering Basis",
    "subtitle": "Pressure-induced elbow straightening, end-restraint sensitivity, bend geometry, and pressure-flexibility modeling.",
    "helpers": [
      [
        "Pressure-driven bend opening",
        "pressure straightening",
        "A curved pipe under internal pressure experiences slightly larger axial pressure area on the extrados than the intrados, creating an outward opening moment that tends to straighten the bend.",
        "Noticeable in high-pressure elbows, 180° return bends, and flexible loops connected to sensitive rotating equipment nozzles during pressure-only or hydrotest cases.",
        "Wall thickness follows para. 304; pressure-induced bend opening affects operating displacements and nozzle/support reactions when pressure stiffening / Bourdon effects are modeled.",
        "ASME B31.3 para. 304, 319; CAESAR II / AutoPIPE Bourdon Pressure Stiffening Reference."
      ],
      [
        "End condition sensitivity",
        "free / guided / restrained",
        "Free bends displace outward with minimal force; guided ends redirect displacement; anchored or nozzle-connected ends convert bend-opening tendency into restraint reactions.",
        "Stiff skid manifolds and short high-pressure pump suction/discharge runs show higher nozzle sensitivity than long flexible pipe-rack loops.",
        "Evaluate resulting nozzle and anchor reactions in operating and hydrotest load cases against API 610 / NEMA SM23 / WRC limits.",
        "ASME B31.3 para. 301.8 / 319 / 321; API 610 / NEMA SM23."
      ],
      [
        "Bend angle geometry",
        "45° / 90° / 180°",
        "Bend angle and R/D curvature directly affect the magnitude and direction of end displacement; 180° return bends and 90° elbows respond differently from 45° offsets.",
        "Large bend angles and thin-wall high-D/t elbows exhibit higher flexibility factor (k) and ovalization sensitivity under pressure and bending.",
        "Component pressure stiffening and flexibility factors (k) follow ASME B31.3 para. 319 and ASME B31J (or Appendix D) in stress models.",
        "ASME B31.3 para. 319; ASME B31J."
      ],
      [
        "Pressure vs. flexibility interaction",
        "modeling discipline",
        "Internal pressure both stiffens elbow cross-sections against ovalization (pressure stiffening) and tends to open curved bends (Bourdon effect).",
        "Enable consistent software pressure-extension and pressure-stiffening options per project stress specification without manually applying duplicate end-cap forces.",
        "Keep pressure wall sizing (para. 304) separate from displacement/reaction verification (para. 302.3.5 / 319 / equipment nozzle criteria).",
        "ASME B31.3; Stress Analysis Software Pressure-Stiffening & Bourdon Modeling Basis."
      ],
      [
        "Engineering modeling scope",
        "model verification",
        "This qualitative screen illustrates how internal pressure and end restraints govern bend straightening versus reaction load.",
        "Verify whether Bourdon / pressure-extension effects significantly alter support loads, guide directions, or pump/compressor nozzle reactions in high-pressure lines.",
        "Verify project stress specification settings for Bourdon effect inclusion in operating and hydrotest load cases under the governing B31.3 edition.",
        "ASME B31.3; Project Piping Stress Specification; Software Theory Manual."
      ]
    ]
  },
  "Combined": {
    "label": "Combined Stress — Engineering Basis",
    "subtitle": "Biaxial σH / σL yield criteria (Von Mises & Tresca) vs. ASME B31.3 category-based stress compliance.",
    "helpers": [
      [
        "Category classification first",
        "B31.3 categories",
        "Combining all stresses into a single scalar without classifying load origin masks whether a stress is primary non-self-limiting or secondary self-limiting.",
        "Operating piping cases combine pressure, sustained gravity, thermal growth, friction, and occasional loads; stress reports verify each B31.3 category separately.",
        "Evaluate pressure containment (para. 304), sustained SL (para. 302.3.5), occasional SOL (para. 302.3.6), and expansion range SE (para. 319) independently.",
        "ASME B31.3 para. 302.3.5, 302.3.6, 304, 319."
      ],
      [
        "Hoop + longitudinal interaction",
        "σH + σL",
        "Pressurized piping experiences biaxial tension (or hoop tension with axial compression under restrained heating or compressive bending), altering effective shear stress.",
        "Under compressive axial bending or thermal compression, (σH − σL) increases Tresca and Von Mises equivalent stress even if individual components stay below yield.",
        "ASME B31.3 treats circumferential pressure design (para. 304) separately from longitudinal stress sums, whereas ASME B31.4 / B31.8 and FEA use biaxial equivalent-stress criteria.",
        "ASME B31.3; ASME B31.8 / B31.4 biaxial stress checks; Thin-Wall Cylinder Mechanics."
      ],
      [
        "Von Mises vs. Tresca",
        "yield criteria",
        "Von Mises (distortion energy) and Tresca (maximum shear stress) are yield criteria for ductile metals; Tresca is slightly more conservative where σH and σL have opposite signs or intermediate ratios.",
        "In piping engineering, Von Mises / Tresca stress intensities are standard for local FEA evaluation of nozzles, trunnions, and non-standard fittings (ASME BPVC Sec. VIII Div. 2).",
        "B31.3 process piping remains governed by category-specific equations unless local FEA (stress linearization into Pm, PL, Pb, Q) is invoked.",
        "ASME BPVC Sec. VIII Div. 2; ASME B31.3; Yield Failure Theories."
      ],
      [
        "Screening limit vs. code allowable",
        "allowable basis",
        "A normalized equivalent-stress envelope screens multiaxial interaction; true code acceptance requires temperature-dependent allowable stress, thickness, and fitting SIFs.",
        "Global beam code checks, local FEA stress linearization, and WRC-107/537 nozzle local stresses serve different verification scopes.",
        "Confirm material allowable stresses (Sh, Sc, SA), corrosion allowance, B31J SIFs, and project design basis prior to issuing stress compliance reports.",
        "ASME B31.3 Appendix A & B31J; WRC-107/537; Project Stress Specification."
      ],
      [
        "ASME B31.3 combined basis",
        "complete workflow",
        "Follow structured stress analysis: classify load driver → establish pipe coordinates → apply category equation → check local fittings & nozzles.",
        "Corrective actions follow the governing check: adjust wall thickness (σH), modify supports (SL), add flexibility loops (SE), or reinforce branches (SIF/FEA).",
        "Key references: para. 304 (pressure), para. 302.3.5 (SL/SE), para. 302.3.6 (SOL), para. 319 (flexibility), Appendix A, and ASME B31J.",
        "ASME B31.3 Process Piping; ASME B31J; Project Piping Specification."
      ]
    ]
  },
  "Summary": {
    "label": "Stress Classification Matrix — Engineering Basis",
    "subtitle": "Coordinate axes, load drivers, ASME B31.3 stress categories, and cyclic fatigue escalation criteria.",
    "helpers": [
      [
        "Verification workflow",
        "axes → driver → clause",
        "Reliable piping review follows a disciplined sequence: confirm coordinate orientation, identify physical load driver, assign stress category, then verify code equation and nozzle loads.",
        "Reports segregate pressure design, sustained cases, thermal expansion cases, occasional events, support reactions, and equipment nozzle loads.",
        "Map each load case to para. 301, 302.3.5, 302.3.6, 304, or 319 under the governing project edition of ASME B31.3.",
        "ASME B31.3 Process Piping; Project Stress Analysis Procedure."
      ],
      [
        "Coordinate verification",
        "σx/σy vs. σθ/σL",
        "Confirm whether stress output uses Cartesian element notation (σx, σy, τxy) or cylindrical pipe coordinates (σθ, σL, τt).",
        "Elbows, skewed lines, and branch tees rotate local member axes along the isometric; check local coordinate axes before reading bending vs. torsion.",
        "Translate software force/moment vectors into cylindrical pipe components prior to code combination or nozzle load comparison.",
        "CAESAR II / AutoPIPE Local Coordinate Basis; ASME B31.3."
      ],
      [
        "Load category verification",
        "primary vs. secondary",
        "Classify whether the physical driver is force-controlled (pressure, dead weight, wind/seismic/PSV) or displacement-controlled (thermal ΔT, settlement).",
        "Displacements do not create sustained stress unless coupled with nonlinear restraints or excessive equipment nozzle stiffness.",
        "Pressure → para. 304; steady force → para. 302.3.5 SL; short-term events → para. 302.3.6 SOL; thermal/settlement → para. 319 SE.",
        "ASME B31.3 para. 302.3.5, 302.3.6, 304, 319."
      ],
      [
        "Fatigue & vibration escalation",
        "Δσ + N + detail",
        "Whenever alternating stress range coexists with high cycle counts and welded stress risers, fatigue and vibration govern over static limits.",
        "Inspect small-bore branches, thermowells, socket welds, vents/drains, and pulsation-prone compressor piping.",
        "Apply para. 302.3.5 stress-range reduction factors (f) for thermal cycles and project vibration/fatigue criteria for high-cycle mechanical loading.",
        "ASME B31.3; ASME B31J; Energy Institute AVIF Vibration Guidelines."
      ],
      [
        "Code compliance scope",
        "project design basis",
        "Parametric diagrams clarify governing physical mechanisms and ASME B31.3 categorization prior to detailed numerical modeling.",
        "Full pipe stress sign-off requires actual line list data, material allowables at temperature, corroded wall thickness, B31J SIFs, support gaps/friction, and vendor nozzle limits.",
        "Governing clauses: para. 300/301, 302, 304, 319, 321, Appendix A, and ASME B31J per the licensed project code edition.",
        "ASME B31.3 Process Piping (project edition); Project Piping Specification."
      ]
    ]
  }
};

function escapeEnrichedLearningText(value) {
  return String(value || '').replace(/[&<>'"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[ch]));
}

function activeEnrichedTabLabel() {
  const label = document.querySelector('.lesson-tabs .tab.active .tabLabel');
  return label ? label.textContent.trim() : 'Static';
}

function renderEnrichedLearning() {
  const data = ENRICHED_LEARNING[activeEnrichedTabLabel()];
  if (!data) return;
  const layer = document.getElementById('fallback-learning-panel');
  const title = document.getElementById('fallback-learning-title');
  const heading = document.getElementById('fallback-learning-heading');
  const subtitle = document.getElementById('fallback-learning-subtitle');
  const grid = document.getElementById('fallback-learning-grid');
  if (!layer || !title || !heading || !subtitle || !grid) return;
  if (document.querySelector('.learning-center-panel')) return;
  layer.hidden = false;
  title.textContent = data.label;
  heading.textContent = data.label;
  subtitle.textContent = data.subtitle;
  grid.innerHTML = data.helpers.map((helper, index) => {
    const [hTitle, route, concept, piping, b313, sources] = helper.map(escapeEnrichedLearningText);
    return `<details class="fallback-helper" ${index === 0 || hTitle.includes('B31.3') ? 'open' : ''}>
      <summary><span>${hTitle}</span><span class="fallback-helper-route"><span>${route}</span><span class="show-label">▼ Show</span><span class="hide-label">▲ Hide</span></span></summary>
      <div class="fallback-helper-body">
        <div class="fallback-cell"><b style="color:#52f0df">Mechanics</b><span>${concept}</span></div>
        <div class="fallback-cell"><b style="color:#55b8ff">Piping Application</b><span>${piping}</span></div>
        <div class="fallback-cell"><b style="color:#ffd75b">ASME B31.3 Basis</b><span>${b313}</span></div>
        ${sources ? `<div class="fallback-cell"><b style="color:#b884ff">Codes & Standards</b><span>${sources}</span></div>` : ''}
      </div>
    </details>`;
  }).join('');
}

function scheduleEnrichedLearningRender() {
  setTimeout(renderEnrichedLearning, 30);
}

window.addEventListener('DOMContentLoaded', () => {
  scheduleEnrichedLearningRender();
  document.addEventListener('click', event => {
    if (event.target.closest('.lesson-tabs .tab')) scheduleEnrichedLearningRender();
  });
  const root = document.getElementById('root');
  if (root) new MutationObserver(scheduleEnrichedLearningRender).observe(root, { childList: true, subtree: true, attributes: true });
});
