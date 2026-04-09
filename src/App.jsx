import { useState } from "react";

const CHARACTERS = {
  Naruto: { series: "Naruto", color: "#E8A020", initials: "N", traits: ["Jinchuriki", "Sage Mode", "Rasengan", "Shadow Clones", "Stubborn willpower", "Knucklehead optimist"] },
  Sasuke: { series: "Naruto", color: "#4A3FA0", initials: "S", traits: ["Sharingan", "Chidori", "Avenger", "Lone wolf", "Uchiha prodigy", "Cold & calculated"] },
  Goku: { series: "Dragon Ball", color: "#E05C20", initials: "G", traits: ["Super Saiyan", "Kamehameha", "Ultra Instinct", "Pure-hearted", "Battle hungry", "Saiyan heritage"] },
  Vegeta: { series: "Dragon Ball", color: "#2250A8", initials: "V", traits: ["Prince of Saiyans", "Galick Gun", "Pride-driven", "Ruthless tactician", "Rival energy", "Final Flash"] },
  Deku: { series: "My Hero Academia", color: "#1A6E3C", initials: "D", traits: ["One For All", "Full Cowling", "Analysis genius", "Self-sacrificing", "Quirkless origin", "Symbol of hope"] },
  Bakugo: { series: "My Hero Academia", color: "#C83030", initials: "B", traits: ["Explosion Quirk", "AP Shot", "Explosive personality", "Win-obsessed", "Tactical genius", "Ash & sweat palms"] },
  Todoroki: { series: "My Hero Academia", color: "#2880C0", initials: "T", traits: ["Half-Cold Half-Hot", "Ice & Fire", "Troubled past", "Stoic demeanor", "Enji's son", "Dual nature"] },
  Piccolo: { series: "Dragon Ball", color: "#2E7A3A", initials: "P", traits: ["Namekian warrior", "Special Beam Cannon", "Mentor figure", "Strategic mind", "Regeneration", "Fused power"] },
  "Spider-Man": { series: "Marvel", color: "#C0202A", initials: "SM", traits: ["Web-slinging", "Spider-sense", "Wall-crawling", "Genius intellect", "Quippy humor", "Great responsibility"] },
  "Iron Man": { series: "Marvel", color: "#B8860B", initials: "IM", traits: ["Powered armor", "Arc reactor", "Genius billionaire", "Repulsor blasts", "AI integration", "Ego-driven hero"] },
  "Captain America": { series: "Marvel", color: "#1C4E8A", initials: "CA", traits: ["Super soldier serum", "Vibranium shield", "Tactical leadership", "Unbreakable morality", "Enhanced strength", "Man out of time"] },
  Wolverine: { series: "Marvel", color: "#C8A020", initials: "W", traits: ["Adamantium claws", "Healing factor", "Berserker rage", "Century of trauma", "Lone warrior", "Mutant X-gene"] },
  Batman: { series: "DC", color: "#303030", initials: "BM", traits: ["No superpowers", "World's greatest detective", "Batarangs", "Peak human conditioning", "Trauma-driven", "Fear as a weapon"] },
  Superman: { series: "DC", color: "#1840A0", initials: "SS", traits: ["Kryptonian physiology", "Heat vision", "Flight", "Invulnerability", "Last son of Krypton", "Symbol of hope"] },
  "Wonder Woman": { series: "DC", color: "#8B1A1A", initials: "WW", traits: ["Amazonian warrior", "Lasso of Truth", "Divine strength", "Godkiller sword", "Daughter of Zeus", "Champion of peace"] },
  Flash: { series: "DC", color: "#C04A00", initials: "FL", traits: ["Speed Force", "Time travel", "Phasing through objects", "Lightning reflexes", "Cheerful optimist", "Forensic scientist"] },
  Luffy: { series: "One Piece", color: "#D03030", initials: "L", traits: ["Gum-Gum fruit", "Gear Fifth", "King of the Pirates dream", "Conqueror's Haki", "Rubber body", "Reckless freedom"] },
  Zoro: { series: "One Piece", color: "#2E7A3A", initials: "Z", traits: ["Three-sword style", "Asura technique", "Greatest swordsman ambition", "Directionally lost", "Stoic dedication", "Conqueror's Haki"] },
  Nami: { series: "One Piece", color: "#E8A020", initials: "Na", traits: ["Weather manipulation", "Clima-Tact", "Navigator genius", "Treasure obsessed", "Tactical brilliance", "Lightning storms"] },
  Ace: { series: "One Piece", color: "#D05010", initials: "A", traits: ["Mera Mera no Mi", "Fire Fist", "Whitebeard commander", "Portgas D. bloodline", "Protective brother", "Died for freedom"] },
  Robin: { series: "One Piece", color: "#5A3A8A", initials: "R", traits: ["Hana Hana no Mi", "Body replication", "Archaeologist", "Dark past survivor", "Calm & analytical", "Ohara's last scholar"] },
};

const SERIES_ORDER = ["Naruto", "Dragon Ball", "My Hero Academia", "Marvel", "DC", "One Piece"];

function CharCard({ name, cd }) {
  return (
    <div style={{flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:"8px", padding:"14px 10px", background:"var(--color-background-secondary)", borderRadius:"var(--border-radius-lg)", border:"1px solid var(--color-border-tertiary)"}}>
      <div style={{width:"52px", height:"52px", borderRadius:"50%", background: cd.color+"22", border:`2px solid ${cd.color}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"13px", fontWeight:500, color:cd.color}}>{cd.initials}</div>
      <div style={{textAlign:"center"}}>
        <p style={{margin:0, fontSize:"13px", fontWeight:500, color:"var(--color-text-primary)"}}>{name}</p>
        <p style={{margin:"2px 0 0", fontSize:"11px", color:"var(--color-text-secondary)"}}>{cd.series}</p>
      </div>
      <div style={{display:"flex", flexWrap:"wrap", gap:"3px", justifyContent:"center"}}>
        {cd.traits.slice(0,3).map(t => (
          <span key={t} style={{fontSize:"10px", padding:"2px 6px", borderRadius:"8px", background:cd.color+"18", color:cd.color, border:`0.5px solid ${cd.color}44`}}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function FusionAvatar({ svg }) {
  return (
    <div style={{width:"100%", aspectRatio:"1", borderRadius:"var(--border-radius-md)", overflow:"hidden", border:"1px solid var(--color-border-tertiary)", background:"var(--color-background-secondary)"}}
      dangerouslySetInnerHTML={{__html: svg}} />
  );
}

const Row = ({ label, value }) => (
  <tr>
    <td style={{padding:"5px 10px 5px 0", fontSize:"12px", color:"var(--color-text-secondary)", whiteSpace:"nowrap", verticalAlign:"top", width:"110px"}}>{label}</td>
    <td style={{padding:"5px 0", fontSize:"13px", color:"var(--color-text-primary)", verticalAlign:"top"}}>{value}</td>
  </tr>
);

export default function DNAMixer() {
  const [char1, setChar1] = useState("Naruto");
  const [char2, setChar2] = useState("Luffy");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const grouped = SERIES_ORDER.reduce((acc, s) => {
    acc[s] = Object.keys(CHARACTERS).filter(n => CHARACTERS[n].series === s);
    return acc;
  }, {});

  async function generate() {
    if (char1 === char2) return;
    setLoading(true); setError(null); setResult(null);
    const c1 = CHARACTERS[char1], c2 = CHARACTERS[char2];

    const prompt = `You are a creative wiki writer and SVG artist. Fuse two fictional characters into a new hybrid and also design their avatar as SVG.

Character 1: ${char1} from ${c1.series}. Color: ${c1.color}. Traits: ${c1.traits.join(", ")}.
Character 2: ${char2} from ${c2.series}. Color: ${c2.color}. Traits: ${c2.traits.join(", ")}.

Respond ONLY with valid JSON, no markdown, no backticks:
{
  "name": "creative hybrid name",
  "alias": "cool alias/title",
  "age": "plausible age",
  "species": "hybrid species/origin",
  "affiliation": "group or faction",
  "nature": "Hero or Anti-Hero or Villain",
  "status": "Active or Deceased or Unknown",
  "powers": ["power 1", "power 2", "power 3", "power 4"],
  "personality": "2 sentences blending both characters",
  "backstory": "3 sentences blending both characters worlds",
  "signature_move": "move name",
  "signature_move_desc": "one sentence description",
  "weakness": "meaningful weakness from the fusion tension",
  "first_appearance": "made-up episode/issue title",
  "avatar_svg": "a complete SVG string (viewBox 0 0 200 200) showing a stylized anime/comic bust portrait of the fusion character. Use flat shapes only — no gradients. Draw: a circular face, hair shapes that blend both characters styles, eyes with color from character 1, costume collar/top blending both color palettes. Use colors ${c1.color} and ${c2.color} as the primary palette. Make it look like a stylized wiki character icon. Output only the inner SVG content (no <svg> tag, just the child elements like <circle>, <path>, <rect>, <polygon>, <ellipse>). Keep it under 800 chars."
}`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:2000, messages:[{role:"user", content:prompt}] })
      });
      const data = await res.json();
      const text = data.content.map(b => b.text||"").join("");
      const parsed = JSON.parse(text.replace(/```json|```/g,"").trim());
      // wrap avatar content in svg tag
      parsed.avatar_svg = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${parsed.avatar_svg}</svg>`;
      setResult(parsed);
    } catch(e) { setError("Fusion failed — try again!"); }
    setLoading(false);
  }

  const c1d = CHARACTERS[char1], c2d = CHARACTERS[char2];

  const SelectEl = ({ val, onChange }) => (
    <select value={val} onChange={e => { onChange(e.target.value); setResult(null); }} style={{width:"100%"}}>
      {SERIES_ORDER.map(s => (
        <optgroup key={s} label={s}>
          {grouped[s].map(n => <option key={n} value={n}>{n}</option>)}
        </optgroup>
      ))}
    </select>
  );

  const nc = result ? (result.nature==="Hero" ? {bg:"#e6f4ec",text:"#1a6e3c",border:"#a3d4b5"} : result.nature==="Villain" ? {bg:"#fce8e8",text:"#a32d2d",border:"#f0a0a0"} : {bg:"#fef4e4",text:"#854f0b",border:"#f5cc80"}) : {};

  return (
    <div style={{padding:"1.5rem 0", fontFamily:"var(--font-sans)"}}>
      <div style={{marginBottom:"1.25rem"}}>
        <h1 style={{fontSize:"22px", fontWeight:500, margin:"0 0 4px", color:"var(--color-text-primary)"}}>Character DNA Mixer</h1>
        <p style={{fontSize:"13px", color:"var(--color-text-secondary)", margin:0}}>Select two characters to generate a fan-fusion wiki entry.</p>
      </div>

      {/* Selectors */}
      <div style={{display:"grid", gridTemplateColumns:"1fr auto 1fr", gap:"12px", alignItems:"center", marginBottom:"1.25rem"}}>
        <div>
          <label style={{fontSize:"12px", color:"var(--color-text-secondary)", display:"block", marginBottom:"5px"}}>Character 1</label>
          <SelectEl val={char1} onChange={setChar1} />
        </div>
        <div style={{fontSize:"18px", color:"var(--color-text-secondary)", paddingTop:"18px"}}>×</div>
        <div>
          <label style={{fontSize:"12px", color:"var(--color-text-secondary)", display:"block", marginBottom:"5px"}}>Character 2</label>
          <SelectEl val={char2} onChange={setChar2} />
        </div>
      </div>

      {/* Character cards centered below selectors */}
      <div style={{display:"flex", gap:"12px", marginBottom:"1.25rem"}}>
        <CharCard name={char1} cd={c1d} />
        <div style={{display:"flex", alignItems:"center", fontSize:"20px", color:"var(--color-text-secondary)", flexShrink:0}}>+</div>
        <CharCard name={char2} cd={c2d} />
      </div>

      <button onClick={generate} disabled={loading || char1===char2} style={{width:"100%", padding:"14px", fontSize:"15px", fontWeight:500, cursor: char1===char2 ? "not-allowed":"pointer", opacity: char1===char2 ? 0.5:1, marginBottom:"0.5rem", background: char1===char2 ? "var(--color-background-secondary)" : "#2a52a2", color: char1===char2 ? "var(--color-text-secondary)" : "#fff", border: "none", borderRadius:"var(--border-radius-lg)", letterSpacing:"0.01em", transition:"opacity 0.15s"}}>
        {loading ? "Generating fusion…" : "Generate Fusion Character"}
      </button>
      {char1===char2 && <p style={{fontSize:"12px", color:"var(--color-text-secondary)", textAlign:"center", margin:"4px 0 0"}}>Choose two different characters.</p>}
      {error && <p style={{color:"var(--color-text-danger)", fontSize:"13px", marginTop:"0.75rem"}}>{error}</p>}

      {/* Wiki result */}
      {result && (
        <div style={{marginTop:"1.75rem", border:"1px solid var(--color-border-secondary)", borderRadius:"var(--border-radius-lg)", overflow:"hidden", background:"var(--color-background-primary)"}}>
          <div style={{background:"#2a52a2", padding:"8px 16px"}}>
            <span style={{fontSize:"13px", fontWeight:500, color:"#fff"}}>{result.name}</span>
            <span style={{fontSize:"11px", color:"rgba(255,255,255,0.65)", marginLeft:"8px"}}>Fan Fusion Universe Wiki</span>
          </div>

          <div style={{display:"grid", gridTemplateColumns:"1fr 200px", gap:0}}>
            {/* Main content */}
            <div style={{padding:"16px 20px", borderRight:"1px solid var(--color-border-tertiary)"}}>
              <div style={{marginBottom:"14px", paddingBottom:"12px", borderBottom:"1px solid var(--color-border-tertiary)"}}>
                <h2 style={{fontSize:"22px", fontWeight:500, margin:"0 0 2px", color:"var(--color-text-primary)"}}>{result.name}</h2>
                <p style={{fontSize:"13px", color:"var(--color-text-secondary)", margin:"0 0 8px", fontStyle:"italic"}}>{result.alias}</p>
                <div style={{display:"flex", gap:"6px", flexWrap:"wrap"}}>
                  <span style={{fontSize:"11px", padding:"2px 9px", borderRadius:"10px", background:nc.bg, color:nc.text, border:`1px solid ${nc.border}`}}>{result.nature}</span>
                  <span style={{fontSize:"11px", padding:"2px 9px", borderRadius:"10px", background:"var(--color-background-secondary)", color:"var(--color-text-secondary)", border:"1px solid var(--color-border-tertiary)"}}>{result.status}</span>
                  <span style={{fontSize:"11px", padding:"2px 9px", borderRadius:"10px", background:"var(--color-background-secondary)", color:"var(--color-text-secondary)", border:"1px solid var(--color-border-tertiary)"}}>Fan Fusion</span>
                </div>
              </div>

              {[["Personality", result.personality], ["Background", result.backstory]].map(([h,t]) => (
                <div key={h} style={{marginBottom:"14px"}}>
                  <h3 style={{fontSize:"13px", fontWeight:500, color:"var(--color-text-primary)", margin:"0 0 6px", paddingBottom:"4px", borderBottom:"1px solid var(--color-border-tertiary)"}}>{h}</h3>
                  <p style={{fontSize:"13px", color:"var(--color-text-primary)", margin:0, lineHeight:1.65}}>{t}</p>
                </div>
              ))}

              <div style={{marginBottom:"14px"}}>
                <h3 style={{fontSize:"13px", fontWeight:500, color:"var(--color-text-primary)", margin:"0 0 6px", paddingBottom:"4px", borderBottom:"1px solid var(--color-border-tertiary)"}}>Abilities</h3>
                <div style={{display:"flex", flexWrap:"wrap", gap:"5px"}}>
                  {result.powers.map(p => (
                    <span key={p} style={{fontSize:"12px", padding:"3px 10px", borderRadius:"var(--border-radius-md)", background:"var(--color-background-secondary)", border:"1px solid var(--color-border-tertiary)", color:"var(--color-text-primary)"}}>{p}</span>
                  ))}
                </div>
              </div>

              <div style={{marginBottom:"14px"}}>
                <h3 style={{fontSize:"13px", fontWeight:500, color:"var(--color-text-primary)", margin:"0 0 6px", paddingBottom:"4px", borderBottom:"1px solid var(--color-border-tertiary)"}}>Weakness</h3>
                <p style={{fontSize:"13px", color:"var(--color-text-primary)", margin:0, lineHeight:1.65}}>{result.weakness}</p>
              </div>

              <div>
                <h3 style={{fontSize:"13px", fontWeight:500, color:"var(--color-text-primary)", margin:"0 0 6px", paddingBottom:"4px", borderBottom:"1px solid var(--color-border-tertiary)"}}>Signature move</h3>
                <p style={{fontSize:"13px", fontWeight:500, color:"var(--color-text-primary)", margin:"0 0 3px"}}>{result.signature_move}</p>
                <p style={{fontSize:"13px", color:"var(--color-text-secondary)", margin:0, lineHeight:1.6}}>{result.signature_move_desc}</p>
              </div>
            </div>

            {/* Infobox sidebar */}
            <div style={{padding:"12px 14px", background:"var(--color-background-secondary)"}}>
              <FusionAvatar svg={result.avatar_svg} />

              <table style={{width:"100%", borderCollapse:"collapse", marginTop:"10px"}}>
                <tbody>
                  <Row label="Full name" value={result.name} />
                  <Row label="Alias" value={result.alias} />
                  <Row label="Age" value={result.age} />
                  <Row label="Species" value={result.species} />
                  <Row label="Affiliation" value={result.affiliation} />
                  <Row label="First appeared" value={result.first_appearance} />
                </tbody>
              </table>

              <div style={{marginTop:"10px", paddingTop:"10px", borderTop:"1px solid var(--color-border-tertiary)"}}>
                <p style={{fontSize:"10px", color:"var(--color-text-secondary)", margin:"0 0 4px", textTransform:"uppercase", letterSpacing:"0.05em"}}>Fusion of</p>
                <p style={{fontSize:"11px", color:"var(--color-text-primary)", margin:0}}>{char1} ({c1d.series})</p>
                <p style={{fontSize:"11px", color:"var(--color-text-primary)", margin:"2px 0 0"}}>{char2} ({c2d.series})</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}