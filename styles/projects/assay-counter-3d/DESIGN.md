# The Assay Counter: Reimagined

A 3D walk-through of a loan qualification engine where each underwriting station
is rendered as a different real-world metaphor — a library, a fortress, a medical
exam, a greenhouse — connected to a live scorecard dashboard showing the BI metrics.

## Architecture

```
┌─────────────────────────────────────────────────┐
│          3D Station Hall (Three.js)              │
│                                                  │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐           │
│  │ 1  │ │ 2  │ │ 3  │ │ 4  │ │ 5  │  ...      │
│  │Lib │ │Fort│ │Med │ │Asay│ │Valt│           │
│  └──┬─┘ └──┬─┘ └──┬─┘ └──┬─┘ └──┬─┘           │
│     │      │      │      │      │               │
│     └──────┴──────┴──────┴──────┘               │
│                    │                             │
│          Click a station → Panel                 │
│                    │                             │
│     ┌──────────────▼──────────────┐              │
│     │     Scorecard Panel         │              │
│     │  - Metric gauges            │              │
│     │  - Band classification      │              │
│     │  - Metaphor visual mapping  │              │
│     │  - Stage gate status        │              │
│     └─────────────────────────────┘              │
└─────────────────────────────────────────────────┘
```

## Station Map

Each station uses a different metaphor domain and visual style.
The palette and material language shift as you walk through the hall.

| # | Step | Metaphor | Style | Palette | Key Object | Metric Focus |
|---|------|----------|-------|---------|------------|-------------|
| 1 | Application Intake | Library | copper-engraving | Dark wood, parchment, brass | Card catalog receiving files | Documents completeness |
| 2 | Identity & KYC | Fortress | hatch | Stone, iron, banner | Portcullis gate, identity shield | Identity verification |
| 3 | Credit Check | Medical Exam | pastel | Clinical white, vital green | Heart monitor, stethoscope | Credit Score (FICO) |
| 4 | Financial Analysis | Assay Office | copper-engraving | Bench wood, basalt, brass | Balance scale, acid bottles | DTI, DSCR, cash flow |
| 5 | Collateral | Vault & Scales | default craft | Steel, marble, gold | Vault door, combination dial | LTV, collateral coverage |
| 6 | Risk Scoring | Canal Locks | blueprint | Stone, water blue, brass | Lock chamber with gauge | Qualification score |
| 7 | Compliance | Classroom | hatch | Chalk white, blackboard green | Blackboard checklist, bell | Regulatory checks |
| 8 | Pricing | Kitchen | pastel | Butcher block, copper, cream | Kitchen scale, recipe card | Interest rate, fees |
| 9 | Decision | Greenhouse | pastel | Terracotta, sage, soil | Root inspection, transplant pot | Overall viability |
| 10 | Funding | Market | copper-engraving | Canvas, warm wood, coin gold | Cash drawer, coin stacks | Disbursement |

## Color System

Each station has its own hue variable (inherited from the original):
- verify (blue) = verified evidence
- gate (red) = hard gate, decline
- score (teal) = scoring
- review (amber) = sent to a person
- terms (violet) = offer terms
- blocked (rose) = blocked

Each metaphor domain adds its own material palette on top:
- Library: `--m-wood: #3a2a1a; --m-parchment: #f0e4c8; --m-brass: #b8944a`
- Fortress: `--m-stone: #8a8a7a; --m-iron: #5a5a60; --m-banner: #a03020`
- Medical: `--m-clinical: #f4f4f0; --m-scrub: #4a8aaa; --m-vital: #40a060`
- etc.

## Scorecard Integration

The scorecard panel appears when you click a station. It shows:

1. **Station header** — metaphor name, description, hue color
2. **Metric gauges** — the 1-3 metrics this station focuses on
   - Ring gauge with score value
   - Band classification (Excellent → Critical)
   - Color-coded by BI semantic colors
3. **Metaphor mapping** — how the metric manifests visually
   - "Credit Score → Heart rate on the monitor"
   - "DTI → Blood pressure reading"
4. **Gate status** — whether this stage is passed/active/blocked
5. **Parts list** — clickable list of objects in this station

## Sample Applicant Data

Using the same 5 businesses from the scorecard dashboard:

| Business | Credit | DTI | LTV | DSCR | Years | Growth | Runway | Amount |
|----------|--------|-----|-----|------|-------|--------|--------|--------|
| Acme Hardware | 695 | 38% | 72% | 1.45x | 4 | 12% | 8 mo | $250K |
| Greenfield Organics | 740 | 28% | 55% | 2.1x | 8 | 22% | 14 mo | $500K |
| QuickShip Logistics | 620 | 44% | 88% | 1.1x | 2 | 5% | 3 mo | $150K |
| Bright Dental | 710 | 32% | 65% | 1.75x | 6 | 8% | 10 mo | $350K |
| Nova Tech | 580 | 48% | 95% | 0.9x | 1 | -3% | 2 mo | $100K |

Each business produces different visual states at each station:
- Greenfield Organics: gates open, lights green, water high
- Nova Tech: gates closed, lights red, water low

## Interaction Model

- **Orbit**: Drag to rotate the hall
- **Zoom**: Scroll to zoom in/out
- **Click station**: Focus camera on that station, open scorecard panel
- **Click part**: Highlight part, show tooltip with metric value
- **Station strip**: Bottom nav bar with colored chips per station
- **Tour mode**: Auto-walk through all 10 stations with narration
- **Application picker**: Dropdown to switch between businesses
- **Arrow keys**: Move between stations
- **Escape**: Back to full hall view
- **Space**: Start/pause tour

## File Structure

```
assay-counter-3d/
├── index.html          # Shell with stage, panel, strip, controls
├── css/
│   ├── world.css       # Layout, panel, strip, tooltips
│   └── stations.css    # Per-station metaphor palettes
├── js/
│   ├── app.js          # Main entry, scene setup, camera, controls
│   ├── hall.js         # Hall geometry (floor, walls, lighting)
│   ├── stations/       # One module per station
│   │   ├── 01-library.js
│   │   ├── 02-fortress.js
│   │   ├── 03-medical.js
│   │   ├── 04-assay.js
│   │   ├── 05-vault.js
│   │   ├── 06-canal.js
│   │   ├── 07-classroom.js
│   │   ├── 08-kitchen.js
│   │   ├── 09-greenhouse.js
│   │   └── 10-market.js
│   ├── scorecard.js    # Panel rendering with BI metrics
│   ├── data.js         # Applicant data and scoring logic
│   ├── tour.js         # Guided tour logic
│   └── labels.js       # HTML overlay labels and tooltips
├── data/
│   └── applications.json
└── README.md
```

## Build Plan

### Phase 1: Shell & Infrastructure (this session)
- [ ] Design spec (this document)
- [ ] HTML shell with stage, panel, strip
- [ ] CSS with per-station metaphor palettes
- [ ] Three.js scene setup (camera, controls, lighting, floor)
- [ ] Scorecard panel with BI metrics rendering
- [ ] Data module with scoring logic

### Phase 2: First 3 Stations (proof of concept)
- [ ] Station 1: Library (card catalog, bookshelves, filing)
- [ ] Station 3: Medical Exam (monitor, stethoscope, triage tags)
- [ ] Station 6: Canal Locks (lock chambers, water, gates, gauges)
- [ ] Station strip navigation
- [ ] Click-to-focus camera movement
- [ ] Scorecard panel integration

### Phase 3: Remaining Stations
- [ ] Station 2: Fortress (portcullis, walls, moat)
- [ ] Station 4: Assay Office (scales, touchstone, acid bottles)
- [ ] Station 5: Vault (door, combination dial, deposit boxes)
- [ ] Station 7: Classroom (blackboard, bell, test tubes)
- [ ] Station 8: Kitchen (scale, bowls, recipe card)
- [ ] Station 9: Greenhouse (pots, soil, thermometer)
- [ ] Station 10: Market (stall, cash drawer, coins)

### Phase 4: Polish
- [ ] Tour mode with narration text
- [ ] Smooth camera transitions
- [ ] Application picker with live data updates
- [ ] Responsive layout (panel collapses on mobile)
- [ ] Dark/light theme
- [ ] Performance optimization
- [ ] Accessibility (keyboard nav, aria labels)

## Technical Notes

- Three.js r163 from cdnjs (UMD build)
- OrbitControls for camera
- Each station is a Three.js Group at a known position in the hall
- Station objects use MeshStandardMaterial with metaphor-specific colors
- Labels are HTML divs positioned via CSS3DRenderer or manual projection
- Scorecard panel uses the same scoring logic as the dashboard artifact
- No external data fetching — all data embedded in the page
