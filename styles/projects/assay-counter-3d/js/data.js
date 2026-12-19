// Applicant data and scoring logic for the Assay Counter 3D
// This is the single source of truth for all metrics, bands, and station logic.

const APPLICATIONS = [
  {id:'acme', business:'Acme Hardware LLC', creditScore:695, dti:38, ltv:72, dscr:1.45, timeInBusiness:4, revenueGrowth:12, cashRunway:8, loanAmount:250000, purpose:'Equipment purchase'},
  {id:'green', business:'Greenfield Organics', creditScore:740, dti:28, ltv:55, dscr:2.1, timeInBusiness:8, revenueGrowth:22, cashRunway:14, loanAmount:500000, purpose:'Expansion'},
  {id:'quick', business:'QuickShip Logistics', creditScore:620, dti:44, ltv:88, dscr:1.1, timeInBusiness:2, revenueGrowth:5, cashRunway:3, loanAmount:150000, purpose:'Working capital'},
  {id:'bright', business:'Bright Dental Group', creditScore:710, dti:32, ltv:65, dscr:1.75, timeInBusiness:6, revenueGrowth:8, cashRunway:10, loanAmount:350000, purpose:'Renovation'},
  {id:'nova', business:'Nova Tech Solutions', creditScore:580, dti:48, ltv:95, dscr:0.9, timeInBusiness:1, revenueGrowth:-3, cashRunway:2, loanAmount:100000, purpose:'Startup capital'},
];

const METRICS = {
  creditScore:    {label:'Credit Score',    unit:'',   range:[300,850], dir:'higher', weight:.25, bands:[{l:'Poor',r:[300,580],c:'bad'},{l:'Fair',r:[580,640],c:'warn'},{l:'Good',r:[640,700],c:'ok'},{l:'Very Good',r:[700,740],c:'ok'},{l:'Excellent',r:[740,850],c:'good'}]},
  dti:            {label:'DTI Ratio',       unit:'%',  range:[0,100],   dir:'lower',  weight:.20, bands:[{l:'Excellent',r:[0,28],c:'good'},{l:'Good',r:[28,36],c:'ok'},{l:'Acceptable',r:[36,43],c:'warn'},{l:'High',r:[43,50],c:'warn'},{l:'Excessive',r:[50,100],c:'bad'}]},
  ltv:            {label:'LTV Ratio',       unit:'%',  range:[0,120],   dir:'lower',  weight:.15, bands:[{l:'Conservative',r:[0,60],c:'good'},{l:'Standard',r:[60,80],c:'ok'},{l:'High',r:[80,90],c:'warn'},{l:'Very High',r:[90,100],c:'warn'},{l:'Underwater',r:[100,120],c:'bad'}]},
  dscr:           {label:'DSCR',            unit:'x',  range:[0,5],     dir:'higher', weight:.20, bands:[{l:'Default Risk',r:[0,1],c:'bad'},{l:'Tight',r:[1,1.25],c:'warn'},{l:'Adequate',r:[1.25,1.5],c:'ok'},{l:'Strong',r:[1.5,2],c:'ok'},{l:'Excellent',r:[2,5],c:'good'}]},
  timeInBusiness: {label:'Years in Business',unit:' yr',range:[0,20],   dir:'higher', weight:.10, bands:[{l:'Startup',r:[0,1],c:'bad'},{l:'Early',r:[1,2],c:'warn'},{l:'Established',r:[2,5],c:'ok'},{l:'Mature',r:[5,20],c:'good'}]},
  revenueGrowth:  {label:'Revenue Growth',  unit:'%',  range:[-20,50],  dir:'higher', weight:.05, bands:[{l:'Declining',r:[-20,0],c:'bad'},{l:'Flat',r:[0,5],c:'warn'},{l:'Growing',r:[5,20],c:'ok'},{l:'High Growth',r:[20,50],c:'good'}]},
  cashRunway:     {label:'Cash Runway',     unit:' mo',range:[0,24],    dir:'higher', weight:.05, bands:[{l:'Critical',r:[0,2],c:'bad'},{l:'Tight',r:[2,4],c:'warn'},{l:'Adequate',r:[4,6],c:'ok'},{l:'Comfortable',r:[6,12],c:'ok'},{l:'Strong',r:[12,24],c:'good'}]},
};

const STATIONS = [
  {id:1, key:'intake',     name:'Application Intake',   metaphor:'Library',       hue:'none',    style:'copper-engraving', metrics:[], desc:'The file arrives and is cataloged — every document sorted into its drawer.'},
  {id:2, key:'kyc',        name:'Identity & KYC',       metaphor:'Fortress',      hue:'verify',  style:'hatch',            metrics:[], desc:'The portcullis rises only for a verified identity. Name, address, beneficial owners — each must match.'},
  {id:3, key:'credit',     name:'Credit Check',         metaphor:'Medical Exam',  hue:'verify',  style:'pastel',           metrics:['creditScore'], desc:'The business gets a check-up. The heart monitor shows the credit pulse; blood pressure reads debt stress.'},
  {id:4, key:'financial',  name:'Financial Analysis',   metaphor:'Assay Office',  hue:'score',   style:'copper-engraving', metrics:['dti','dscr','cashRunway','revenueGrowth'], desc:'The assayer weighs the financials on precision scales. Each ratio is an acid test; each passes or fails.'},
  {id:5, key:'collateral', name:'Collateral Evaluation',metaphor:'Vault & Scales',hue:'score',   style:'default',          metrics:['ltv'], desc:'The vault door has a combination dial. Each number must align before it opens to reveal the secured assets.'},
  {id:6, key:'risk',       name:'Risk Scoring',         metaphor:'Canal Locks',   hue:'score',   style:'blueprint',        metrics:['qualificationScore'], desc:'The application is a boat rising through locks. The water level is the qualification score; each gate opens when criteria are met.'},
  {id:7, key:'compliance', name:'Compliance Check',     metaphor:'Classroom',     hue:'verify',  style:'hatch',            metrics:[], desc:'The blackboard lists every regulatory requirement. The bell rings only when every box is checked.'},
  {id:8, key:'pricing',    name:'Pricing',              metaphor:'Kitchen',       hue:'terms',   style:'pastel',           metrics:[], desc:'The rate is a recipe — base ingredient plus risk seasoning plus margin, weighed on a kitchen scale.'},
  {id:9, key:'decision',   name:'Decision',             metaphor:'Greenhouse',    hue:'review',  style:'pastel',           metrics:['qualificationScore'], desc:'The underwriter inspects the roots. Is this business ready to transplant into the larger pot? The hardiness tag gives the verdict.'},
  {id:10,key:'funding',    name:'Funding Release',      metaphor:'Market',        hue:'terms',   style:'copper-engraving', metrics:[], desc:'The cash drawer opens. Coins are counted, the receipt printed, the funds released to the business.'},
];

function scoreBand(key, val) {
  const m = METRICS[key];
  if (!m) return {band:'—',color:'ok',pct:0};
  const [lo,hi] = m.range;
  const pct = Math.max(0, Math.min(1, (val-lo)/(hi-lo)));
  for (const b of m.bands) if (val >= b.r[0] && val < b.r[1]) return {band:b.l, color:b.c, pct: m.dir==='lower' ? 1-pct : pct};
  const last = m.bands[m.bands.length-1];
  return {band:last.l, color:last.c, pct: m.dir==='lower' ? 1-pct : pct};
}

function overallScore(row) {
  let sum=0, tw=0;
  for (const [k,m] of Object.entries(METRICS)) {
    if (row[k]==null) continue;
    sum += scoreBand(k, +row[k]).pct * 100 * m.weight;
    tw += m.weight;
  }
  return tw > 0 ? Math.round(sum/tw) : 0;
}

function stageFor(row) {
  const score = overallScore(row);
  if (scoreBand('creditScore', +row.creditScore).color === 'bad') return 2;
  if (+row.timeInBusiness < 1) return 2;
  if (scoreBand('dti', +row.dti).color === 'bad' || scoreBand('dscr', +row.dscr).color === 'bad') return 4;
  if (scoreBand('ltv', +row.ltv).color === 'bad') return 5;
  if (score < 40) return 6;
  if (score < 60) return 9;
  if (score < 80) return 9;
  return 10;
}

function verdict(score) {
  if (score >= 80) return 'Approved';
  if (score >= 60) return 'Conditional';
  if (score >= 40) return 'Referred';
  return 'Declined';
}

window.AssayData = { APPLICATIONS, METRICS, STATIONS, scoreBand, overallScore, stageFor, verdict };
