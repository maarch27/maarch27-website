"use client";

import { useEffect, useRef, useState } from "react";

/* =====================================================================
   YOUR DETAILS
   ===================================================================== */
const email = "Collaborationmaarch27@gmail.com";
const social = [
  { name: "Instagram", icon: "ig", url: "https://www.instagram.com/maarch_27/" },
  { name: "TikTok", icon: "tt", url: "https://www.tiktok.com/@maarch_27" },
  { name: "YouTube", icon: "yt", url: "https://youtube.com/@maarch_27" },
  { name: "Pinterest", icon: "pin", url: "https://pin.it/3zNEyUu4A" },
  { name: "Linktree", icon: "link", url: "https://linktr.ee/maarch_27" },
  { name: "Behind the scenes", icon: "ig", url: "https://www.instagram.com/maarch_in_france/" },
  { name: "Email", icon: "mail", url: `mailto:${email}` },
];
const franceIG = "https://www.instagram.com/maarch_in_france/";

/* =====================================================================
   PHOTOS  (all live in public/image/)
   HERO is the first-page picture: change this one filename to swap it.
   ===================================================================== */
const HERO = "_hero-collage.jpg";
const HERO_POS = "50% 50%";
const P = (n: string) => "/image/" + encodeURIComponent(n);

// The four photos beside "About me"
const HERO4 = ["paris-bag-1.jpg", "paris-bag-2.jpg", "paris-bag-3.jpg", "paris-bag-4.jpg"]; // already inside the hero collage
const ABOUT = ["facial-gua-sha.jpg", "glasses-selfie.jpg", "autumn-bench.jpg", "street-brown.jpg"];

// Every photo is used in exactly one place on the site, so nothing repeats.
// Pick a world (per category) takes the photos below.
// Everything else in public/image (including any photo you add later) goes to "My creative work".
type Cat = "Christmas" | "Beauty" | "Fashion" | "Tech" | "Lifestyle" | "Travel";
const cats: Cat[] = ["Christmas", "Beauty", "Fashion", "Tech", "Lifestyle"];
const KNOWN = ["IMG_1434.JPG","IMG_1701.JPG","IMG_2092.JPG","IMG_2319.jpg","IMG_4554.JPG","IMG_4560.JPG","IMG_4562.JPG","IMG_4616.JPG","IMG_4816.JPG","IMG_4830.JPG","IMG_5214.jpg","IMG_5216.JPG","IMG_6559.JPG","IMG_6704.jpg","IMG_8716.jpg","Tezza-8005.JPG","armani-gallery.jpg","armani-violins.jpg","autumn-bench-wide.jpg","autumn-bench.jpg","bowling-polka.jpg","exmiloo-brow.jpg","facial-gua-sha.jpg","filming-setup.jpg","glasses-selfie.jpg","camera-pool.jpg","swimwear-edit.jpg","tripod-bags.jpg","watch-hand.jpg","shoes-italo.jpg","cerave.jpg","camera-orange.jpg","dossier-lying.jpg","dossier-flatlay.jpg","mirror-room.jpg","travel-grid.jpg","clarins.jpg","green-mask.jpg","mask-blue-towel.jpg","paris-bag-1.jpg","paris-bag-2.jpg","paris-bag-3.jpg","paris-bag-4.jpg","street-brown.jpg"];
// Photos placed on purpose in other sections (so they are NOT repeated in My creative work)
const ME_PHOTO = "IMG_5216.JPG";
const WHYNOT = ["dossier-lying.jpg", "camera-orange.jpg"];
const FLOATS = ["watch-hand.jpg", "shoes-italo.jpg", "clarins.jpg", "tripod-bags.jpg", "cerave.jpg"];
const SKIP = ["autumn-bench-wide.jpg", "mask-blue-towel.jpg", "IMG_1434.JPG", "IMG_4560.JPG"]; // near-duplicates and tight crops
const USED = new Set<string>([HERO, ...HERO4, ...ABOUT, ME_PHOTO, ...WHYNOT, ...FLOATS, ...SKIP]);
// My creative work: every other photo, each shown once. This order mixes tall and wide shots.
const GALLERY_FIRST = ["IMG_4616.JPG", "swimwear-edit.jpg", "armani-violins.jpg", "travel-grid.jpg", "IMG_1701.JPG", "bowling-polka.jpg", "dossier-flatlay.jpg", "IMG_4554.JPG", "camera-pool.jpg", "IMG_5214.jpg", "IMG_4830.JPG", "green-mask.jpg"];

type Reel = { id: string; type?: "p"; title: string; cat: Cat; tag?: string; xmas?: true };
/* Instagram ids grow with time, so comparing them in this alphabet puts the newest post first. */
const IG_ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const igRank = (id: string) => { let n = 0; for (let i = 0; i < 11; i++) n = n * 64 + Math.max(0, IG_ABC.indexOf(id[i] ?? "A")); return n; };
const newest = (a: { id: string }, b: { id: string }) => igRank(b.id) - igRank(a.id);

const reels: Reel[] = [
  // New this week
  { id: "DgvTzSVhzQ3", title: "Aivela smart ring: wellness glow up", cat: "Tech", tag: "Smart ring", xmas: true },
  { id: "DM559XXoFOX", title: "Waterproof glow lipstick", cat: "Beauty", tag: "Lipstick" },
  { id: "DOoubEPiIfV", title: "New beginnings in Paris", cat: "Lifestyle", tag: "1.5M views" },
  // Beauty
  { id: "DfOxsGrxWi8", title: "Advent calendar sneak peek", cat: "Beauty", tag: "Christmas", xmas: true },
  { id: "DgnhnTNoZsf", title: "Finale awards beauty box", cat: "Beauty", tag: "Christmas", xmas: true },
  { id: "DfgtczyBCYS", title: "Travel-size perfumes to gift", cat: "Beauty", tag: "Gift idea", xmas: true },
  { id: "DfIYRToxnmo", title: "Black Friday K-beauty haul", cat: "Beauty", tag: "Black Friday", xmas: true },
  { id: "DgY1STuBcb6", title: "3 steps to glowy skin", cat: "Beauty", tag: "Skincare" },
  { id: "Dc1Z3PEx-yz", title: "Skin glow with Anua", cat: "Beauty" },
  { id: "DcctOHOoE_w", title: "Pixel Pure skincare", cat: "Beauty" },
  { id: "DV_nhb5CP56", title: "Beauty favourites", cat: "Beauty" },
  { id: "DSGG3RtCFDl", title: "Beauty favourites", cat: "Beauty" },
  { id: "DVeUDLMCDY-", title: "Hair care ritual", cat: "Beauty" },
  { id: "DUnxGS0iN5e", title: "Hair care ritual", cat: "Beauty" },
  // Fashion
  { id: "Dgig62IhGDW", title: "Christmas sparkle jewelry", cat: "Fashion", tag: "Christmas", xmas: true },
  { id: "DfVJAImEc7a", type: "p", title: "Fall boots, styled", cat: "Fashion", tag: "Styling" },
  { id: "DfT0WYBkc2u", type: "p", title: "5 outfit styling tips", cat: "Fashion", tag: "Styling" },
  { id: "Daiay-VImXK", title: "Bracelet & necklace", cat: "Fashion", tag: "Accessories" },
  { id: "DeHstaVIgYr", title: "Pop-up bag", cat: "Fashion", tag: "Bags" },
  { id: "Ddhn4UKiGif", type: "p", title: "Mercedes-Benz event style", cat: "Fashion" },
  { id: "DWGtfNoCJoY", title: "Fashion style", cat: "Fashion" },
  { id: "DKZhEQaBwW3", title: "Sunglasses", cat: "Fashion", tag: "Accessories" },
  { id: "DfiHDJIR4Jn", title: "Squat proof shorts", cat: "Fashion", tag: "Activewear" },
  // Tech
  { id: "DeRvV7tIweA", title: "Camera battery charger & SSD", cat: "Tech", tag: "Gadget" },
  { id: "DcubwVaIhYI", title: "Tech speaker", cat: "Tech", tag: "Audio" },
  { id: "DR2Q5m7iCjb", title: "Calorie counter app", cat: "Tech", tag: "App" },
  { id: "DX99Dl8xH5_", title: "Stress watch app", cat: "Tech", tag: "App" },
  { id: "DYvL3gFodut", title: "AirPods case accessories", cat: "Tech", tag: "Accessories" },
  { id: "Db6Rv8fRZaU", title: "iPhone case & light holder", cat: "Tech", tag: "Accessories" },
  { id: "DbBi7iToEXY", title: "Couple bracelet", cat: "Tech", tag: "Smart bracelet" },
  // Lifestyle
  { id: "DgGL94Zkb5t", type: "p", title: "Advent calendars & glow", cat: "Lifestyle", tag: "Christmas", xmas: true },
  { id: "DfX2-dQh4ya", title: "Christmas shopping season", cat: "Lifestyle", tag: "Christmas", xmas: true },
  { id: "DgRxgmvkWcM", type: "p", title: "Paris outfit & photo spots", cat: "Lifestyle", tag: "Paris" },
  { id: "DeUOzv0oyM7", title: "Paris pop-up guide", cat: "Lifestyle", tag: "Events" },
  { id: "Df5EQvhIBhQ", title: "Bestie dates in Paris", cat: "Lifestyle", tag: "Paris" },
  { id: "DeSGnKCxolu", title: "Paris girl math", cat: "Lifestyle", tag: "Paris" },
  { id: "DeP2XPHRwGj", title: "Mercedes-Benz event diaries", cat: "Lifestyle", tag: "Creator life" },
  { id: "DfFhgq8RoP4", title: "Behind the scenes of a creator day", cat: "Lifestyle", tag: "Creator life" },
  { id: "DeBBztMI6Rl", title: "My story", cat: "Lifestyle", tag: "Creator life" },
  { id: "DbYs4y6I9uN", title: "Fragment Dossier", cat: "Lifestyle" },
  { id: "DeZq_9mIbtb", title: "Hi, I'm Mariam", cat: "Lifestyle", tag: "Creator life" },
  { id: "DdRvsjZxd9q", title: "What brands really want", cat: "Lifestyle", tag: "Creator life" },
  { id: "Dd40qPFI4LR", title: "AUPEN bag moment in Paris", cat: "Fashion", tag: "Bags" },
  { id: "DbZkxcyIlID", title: "Color roulette", cat: "Fashion", tag: "Shein" },
  { id: "DbRMsFkxtyO", title: "A TV you can move anywhere", cat: "Tech", tag: "Gadget" },
  { id: "DWpYfPuiNXh", title: "Vlog", cat: "Lifestyle" },
];
// Cover photos for reels (real Instagram covers in public/reels/<id>.jpg win when present)
const coverPool: Record<Cat, string[]> = {
  Christmas: ["IMG_4562.JPG"],
  Beauty: ["IMG_4562.JPG", "mask-blue-towel.jpg", "IMG_6559.JPG", "armani-gallery.jpg", "glasses-selfie.jpg", "IMG_4560.JPG"],
  Fashion: ["autumn-bench-wide.jpg", "IMG_5216.JPG", "glasses-selfie.jpg", "IMG_4560.JPG", "armani-gallery.jpg", "IMG_4562.JPG"],
  Tech: ["filming-setup.jpg", "IMG_6704.jpg", "IMG_4830.JPG", "IMG_1434.JPG", "armani-gallery.jpg", "IMG_4554.JPG"],
  Lifestyle: ["autumn-bench-wide.jpg", "glasses-selfie.jpg", "IMG_4562.JPG"],
  Travel: ["IMG_5216.JPG"],
};
// "More about me": edit these lines freely, they are only text.
const meIntro = "Behind every video there is a real person, and brands tell me that is exactly why it works.";
const meFacets: [string, string][] = [
  ["Between two worlds", "I split my life between the USA and France and travel often, so my content carries both: the polish of Paris and the ease of everyday life."],
  ["Hands-on, start to finish", "I plan, style, film, edit and voice every piece myself in my own studio with professional light and camera, so nothing gets lost between the idea and the final film."],
  ["Genuine over perfect", "I only make content that feels like a real recommendation from a friend with great taste, never a stiff ad. That is what keeps people watching and buying."],
  ["Easy to work with", "Clear briefs, quick replies, honest ideas and delivery on time. Brands come back because the process feels as good as the result."],
];
// Known cover matches (reel id -> photo of that exact video). Add more as you confirm them.
const reelCover: Record<string, string> = { "Dc1Z3PEx-yz": "IMG_1701.JPG", "DV_nhb5CP56": "IMG_5214.jpg" };
const igUrl = (r: { id: string; type?: "p" }) => `https://www.instagram.com/${r.type === "p" ? "p" : "reel"}/${r.id}/`;

const palettes: Record<Cat, { note: string; c: [string, string, string, string] }> = {
  Christmas: { note: "cranberry, pine and gold, the holiday edit", c: ["#e9d3a0", "#b3202f", "#6e1224", "#1f4d38"] },
  Beauty: { note: "soft skin tones, rose and clean light", c: ["#f4cfd0", "#c98a8f", "#8d4658", "#f6ede1"] },
  Fashion: { note: "deep tones, gold detail, high contrast", c: ["#d8bd8f", "#6d4a2a", "#3a1217", "#f6ede1"] },
  Tech: { note: "apps, smart bracelets, audio and everyday gadgets", c: ["#d5dbe0", "#8793a1", "#3f4856", "#f4efe6"] },
  Lifestyle: { note: "warm, lived-in and relaxed", c: ["#ecd7b8", "#b98a6a", "#7a3b45", "#f6ede1"] },
  Travel: { note: "city light, golden hour and open air", c: ["#e6dcc8", "#b9a27a", "#7d5a3c", "#f6ede1"] },
};

const coverOf = (r: Reel) => {
  const pool = coverPool[r.cat];
  const idx = reels.filter((x) => x.cat === r.cat).indexOf(r);
  return reelCover[r.id] ?? pool[idx % pool.length];
};

const brands: [string, string][] = [
  ["Armani", "armani"], ["Kylie Cosmetics", "kylie-cosmetics"], ["Maybelline", "maybelline"], ["L’Oréal Paris", "loreal-paris"], ["NYX", "nyx"], ["Huda Beauty", "huda-beauty"],
  ["Anua", "anua"], ["Numbuzin", "numbuzin"], ["Glossybox", "glossybox"], ["Heimish", "heimish"], ["Halara", "halara"], ["Temu", "temu"],
  ["Shein", "shein"], ["Pepper Mayo", "pepper-mayo"], ["Italo Jewelry", "italo-jewelry"], ["JW Pei", "jw-pei"], ["Von Dutch", "von-dutch"], ["Bob and Brad", "bob-and-brad"],
  ["Totwoo", "totwoo"], ["Pascal", "pascal"], ["Doogee", "doogee"], ["Blackview", "blackview"], ["Perfect Corset", "perfect-corset"],
];
const wordBrands = ["StyleKorean", "StyleWe", "Franco Sarto", "Dossier", "AUPEN", "Tribit", "Pixelpure", "Aulumu", "CalBye", "YesStyle", "Glow Recipe", "Aivela", "Kiko Milano", "Opershyne"];
const tickerA = brands.slice(0, 12).map((b) => b[0]);
const tickerB = brands.slice(12).map((b) => b[0]);
const shapeCycle = ["scallop", "squircle", "arch", "blob"] as const;

const skills = ["Creative direction", "Scriptwriting", "Video editing", "Viral hooks", "Voice-over", "On-camera", "Photography", "Graphic design"];
const facts: [string, string][] = [["150K", "Instagram followers"], ["500+", "brands"], ["4+", "years creating"], ["1.0M", "views in 30 days"]];

const why: { t: string; d: string }[] = [
  { t: "Real lifestyle, not staged ads", d: "Your product enters a real day, so people recognise themselves in it and trust it." },
  { t: "A strategy behind every frame", d: "I build the hook, story and call to action around your goal: awareness, sales or installs." },
  { t: "Hooks that stop the scroll", d: "I write the first second first, and deliver hook variations so you can test what works." },
  { t: "A pro setup, one person to brief", d: "My own studio, camera and lighting, with concept, filming, editing and voice-over from me." },
  { t: "An audience that listens", d: "150K followers, 95% in the USA and Europe, 70% women, with whitelisting and usage rights available." },
];
const versus: [string, string][] = [
  ["Generic scripts that could be for any brand", "A concept built around your product, your tone and your goal"],
  ["Content that looks like an ad and gets scrolled past", "Lifestyle content that feels like a recommendation from a friend"],
  ["Several people to brief: writer, filmer, editor", "One creator for concept, filming, editing and voice-over"],
  ["Hooks guessed once and hoped for", "Hook variations, so you can test what performs"],
  ["Followers with no clear audience", "A defined audience: 95% USA and Europe, 70% women"],
];

const services: [string, string, string][] = [
  ["UGC videos", "Natural, scroll-stopping video built around your product and campaign goal. Hook, script, filming and edit, all in one.", "Hook variations · Captions · Ready to post"],
  ["Instagram Reels", "Sponsored Reels with a strong first second, a clear story and pacing made for the feed.", "Concept · Filming · Editing"],
  ["Carousels & photos", "Styled product and lifestyle carousels with clean, editorial imagery for your feed and your site.", "Product shots · Lifestyle · Retouching"],
  ["UGC for paid ads", "Content built to convert on paid channels, with hook variations and usage rights.", "Whitelisting · Spark Ads · Extra cuts"],
  ["Demos & unboxings", "First impressions, swatches, try-ons and tutorials that feel like a recommendation, not an ad.", "Unboxing · Try-on · Tutorials"],
  ["Testimonials & interviews", "On-camera reviews and interview-style videos in a natural, trustworthy voice.", "To camera · Q&A · Reviews"],
  ["Hotels, travel & experiences", "Stays, restaurants, events and trips filmed as one cinematic story.", "Hospitality · Events · Travel"],
  ["YouTube videos", "Longer reviews and storytelling edits for deeper product education.", "Review · Story edit · Thumbnail"],
  ["Voice-over & scripting", "Professional scriptwriting and narrated edits, written in your brand’s tone.", "Script · Voice-over · Revisions"],
];
const steps = [["Brief", "You share the product, goal and timeline."], ["Concept", "I send the idea, hook and script for approval."], ["Create", "I set up, film, edit and voice it myself."], ["Deliver", "Final cuts and variations, ready to post or run as ads."]];

const faq: [string, string][] = [
  ["Do you accept gifted or affiliate-only collaborations?", "I only work on paid partnerships. Every collaboration includes a fee agreed before we start."],
  ["What does a collaboration include?", "Concept, hook and script for your approval, then filming, editing and voice-over by me, delivered ready to post or run as an ad."],
  ["Can we use the content in our ads?", "Yes. Usage rights, whitelisting and Spark Ads are available as add-ons, priced by duration and channels."],
  ["How do I send the product?", "Once we agree on the brief and fee, I send you the shipping details by email."],
  ["How fast can you deliver?", "It depends on the brief and the number of pieces. Tell me your launch date and I will confirm the timeline before we start."],
  ["How do we start?", "Pick a day in the calendar below and send the form, or email me directly. I reply within 48 hours."],
];

// Words from real messages brands sent me (Instagram DMs and emails)
const quotes: { q: string; by: string }[] = [
  { q: "The content you created was excellent and helped increase our sales even more.", by: "Gloss Room" },
  { q: "It truly seems like our product shines even brighter thanks to your amazing presence. We are beyond grateful!", by: "HeartPercent" },
  { q: "Your dedication and creativity have made a significant impact on our brand community.", by: "Numbuzin" },
  { q: "I really appreciate all the care you put into this. Thank you so much.", by: "Chillab" },
  { q: "We look forward to more collaborations with you in the future.", by: "Vraiko" },
];
const projectTypes = ["UGC video", "Reel or carousel", "Product demo or unboxing", "Hotel or travel", "Photos", "Not sure yet"];

/* Sends the inquiry straight to the inbox.
   1) If NEXT_PUBLIC_WEB3FORMS_KEY is set (Vercel > Settings > Environment Variables), it uses Web3Forms: no activation email needed.
   2) Otherwise it uses FormSubmit, which needs ONE click on its "Activate form" email after the first test message. */
const W3F_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "5fd584e8-b8e0-4500-8acc-31be9e47547a"; // public key, safe to keep in the page
async function sendInquiry(fields: Record<string, string>, subject: string) {
  const useW3F = !!W3F_KEY;
  const r = await fetch(useW3F ? "https://api.web3forms.com/submit" : `https://formsubmit.co/ajax/${email}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(useW3F
      ? { access_key: W3F_KEY, subject, from_name: "Maarch27 website", replyto: fields["email"], ...fields }
      : { ...fields, _subject: subject, _replyto: fields["email"], _template: "table", _captcha: "false" }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || String(j.success) !== "true") throw new Error(j.message || "Could not send");
}

/* =====================================================================
   SMALL PIECES
   ===================================================================== */
function Img({ src, alt, className, pos, eager, onFail, onLoad }: { src: string; alt: string; className?: string; pos?: string; eager?: boolean; onFail?: () => void; onLoad?: (e: React.SyntheticEvent<HTMLImageElement>) => void }) {
  const [bad, setBad] = useState(false);
  useEffect(() => { if (bad) onFail?.(); }, [bad]); // eslint-disable-line react-hooks/exhaustive-deps
  if (bad) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img key={src} className={className} src={src} alt={alt} style={pos ? { objectPosition: pos } : undefined} loading={eager ? "eager" : "lazy"} onError={() => setBad(true)} onLoad={onLoad} />;
}

function Float({ src, side, shape }: { src: string; side: "l" | "r"; shape: 1 | 2 | 3 | 4 }) {
  return <div className={`fl fl-${side} fls${shape}`} aria-hidden="true"><Img src={P(src)} alt="" /></div>;
}

function Icon({ name }: { name: string }) {
  const q = { width: 21, height: 21, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "ig") return <svg {...q}><rect x="3" y="3" width="18" height="18" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></svg>;
  if (name === "tt") return <svg {...q}><path d="M14 3v11.2a3.7 3.7 0 1 1-3.7-3.7" /><path d="M14 3c.4 2.6 2 4.3 4.8 4.6" /></svg>;
  if (name === "yt") return <svg {...q}><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" /></svg>;
  if (name === "pin") return <svg {...q}><circle cx="12" cy="12" r="9.2" /><path d="M10.6 17.5l1.7-7M9.8 13.2c-.6-2.6 1.1-4.4 3-4.4 1.6 0 2.7 1.1 2.7 2.6 0 2-1.2 3.4-2.6 3.4-.8 0-1.4-.6-1.2-1.3" /></svg>;
  if (name === "link") return <svg {...q}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>;
  return <svg {...q}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 7l8.5 6.2L20.5 7" /></svg>;
}

/* Soft shapes used to frame photos and brand badges (clip-paths, defined once). */
function polar(r: (t: number) => number, n = 180) {
  let d = "";
  for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; const rr = r(t); d += `${i ? "L" : "M"}${(0.5 + rr * Math.cos(t)).toFixed(4)},${(0.5 + rr * Math.sin(t)).toFixed(4)}`; }
  return d + "Z";
}
function Shapes() {
  const shapes: Record<string, string> = {
    scallop: polar((t) => 0.455 + 0.04 * Math.cos(10 * t)),
    flower: polar((t) => 0.43 + 0.065 * Math.cos(6 * t)),
    blob: polar((t) => 0.44 + 0.04 * Math.cos(3 * t) + 0.02 * Math.sin(5 * t + 1)),
    squircle: polar((t) => 0.5 / Math.pow(Math.pow(Math.abs(Math.cos(t)), 4) + Math.pow(Math.abs(Math.sin(t)), 4), 0.25)),
    arch: "M0,1 L0,0.5 C0,0.2 0.22,0 0.5,0 C0.78,0 1,0.2 1,0.5 L1,1 Z",
    archdown: "M0,0 L1,0 L1,0.5 C1,0.8 0.78,1 0.5,1 C0.22,1 0,0.8 0,0.5 Z",
  };
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>{Object.entries(shapes).map(([k, d]) => <clipPath key={k} id={`sh-${k}`} clipPathUnits="objectBoundingBox"><path d={d} /></clipPath>)}</defs>
    </svg>
  );
}

/* ---------------------------------------------------------------------
   CHRISTMAS DECOR: falling golden snow + a string of lights under the header
   --------------------------------------------------------------------- */
/* Golden sparkles that follow the cursor (desktop only, light touch) */
/* Sticky "Book a call" pill that appears after the first screen */
function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700 && !document.getElementById("book")?.matches(":hover"));
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <a href="#book" className={`sticky-cta${show ? " on" : ""}`} aria-hidden={!show} tabIndex={show ? 0 : -1}><i aria-hidden="true">✦</i> Limited holiday spots <span>·</span> Book a call</a>;
}

/* Brands as baubles arranged in a tree shape (no drawn tree): logos fill the baubles, bottom rows are gift boxes,
   twinkling lights hang between rows, snow falls, the star glows. Designed at 390px wide, scaled to fit. */
const FIR_W = 390, FIR_D = 70, FIR_RH = 58, FIR_TOP = 70;
const FIR_PLAN = [1, 2, 3, 2, 3, 4, 3, 4, 5, 4, 3, 3]; // three stepped tiers like a fir, then gift boxes under it
const FIR_TREE_ROWS = 9, FIR_TRUNK = 46;
const FIR_TIERS: [number, number][] = [[0, 3], [3, 6], [6, 9]];
const firY = (ri: number) => FIR_TOP + ri * FIR_RH + (ri >= FIR_TREE_ROWS ? FIR_TRUNK : 0);
const FIR_H = firY(FIR_PLAN.length) + 70;
const BULB = ["#ff5a6e", "#ffd96b", "#5fe0a0", "#fff4d0", "#ff8fa0"];
function BrandTree({ items }: { items: [string, string | null][] }) {
  const [s, setS] = useState(1);
  const [on, setOn] = useState(false);
  const [lit, setLit] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!on) return; const t = setTimeout(() => setLit(true), 2200); return () => clearTimeout(t); }, [on]);
  useEffect(() => {
    const f = () => setS(Math.min(1.6, (window.innerWidth - 24) / FIR_W));
    f(); window.addEventListener("resize", f);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) io.observe(ref.current);
    return () => { window.removeEventListener("resize", f); io.disconnect(); };
  }, []);
  const colors = ["green", "gold", "red", "green", "cream", "gold", "red", "green"];
  const cx = FIR_W / 2;
  const bulbs: { x: number; y: number; c: string; d: number }[] = [];
  FIR_PLAN.forEach((n, ri) => {
    if (ri === 0 || ri >= FIR_TREE_ROWS) return;
    const w = (n * (FIR_D + 4)) / 2 + 6;
    for (let t = 0; t <= 8; t++) bulbs.push({ x: cx - w + (2 * w * t) / 8, y: firY(ri) - 8 + 9 * Math.sin((Math.PI * t) / 8), c: BULB[(t + ri) % BULB.length], d: ((t * 7 + ri * 3) % 10) * 0.25 });
  });
  let k = 0;
  return (
    <>
    <div ref={ref} className={`fir${on ? " on" : ""}${lit ? " lit" : ""}`} style={{ height: FIR_H * s }}>
      <div className="fir-in" style={{ width: FIR_W, height: FIR_H, transform: `scale(${s})` }}>
        <span className="fir-glow" aria-hidden="true" />
        {FIR_TIERS.map(([a, b], t) => { const mx = Math.max(...FIR_PLAN.slice(a, b)); const w = mx * (FIR_D + 4) + 26; return <span key={t} className="fir-tier" aria-hidden="true" style={{ left: cx - w / 2, top: firY(a) - 12, width: w, height: (b - a) * FIR_RH + 40 }} />; })}
        {Array.from({ length: 16 }, (_, i) => <i key={i} className="fir-snow" aria-hidden="true" style={{ left: (i * 61) % FIR_W, animationDelay: `${(i % 8) * -1.1}s`, animationDuration: `${7 + (i % 5)}s`, width: 3 + (i % 3), height: 3 + (i % 3) }} />)}
        {bulbs.map((b, i) => <i key={i} className="fir-bulb" aria-hidden="true" style={{ left: b.x, top: b.y, background: b.c, color: b.c, ["--n" as string]: i }} />)}
        <button type="button" className="fir-star" aria-label={lit ? "Turn the tree lights off" : "Turn the tree lights on"} aria-pressed={lit} onClick={() => setLit((v) => !v)}>★</button>
        {FIR_PLAN.map((n, ri) => items.slice(k, k + n).map(([name, file], j) => {
          const i = k++;
          const gift = ri >= FIR_TREE_ROWS;
          const x = cx - (n * FIR_D + (n - 1) * 4) / 2 + j * (FIR_D + 4);
          return (
            <span key={name} className="fir-slot" style={{ left: x, top: firY(ri), ["--i" as string]: i }}>
              <span className={`orn ${gift ? "gift" : "ball"} ${colors[(i * 3 + ri) % colors.length]}`} title={name} style={{ ["--d" as string]: `${FIR_D}px`, ["--sw" as string]: `${(i % 7) * -0.7}s` }}>
                {!gift && <span className="cap" aria-hidden="true" />}
                <span className="disc">{file ? <Img src={`/brands/${file}.png`} alt={name} /> : <em>{name}</em>}</span>
              </span>
            </span>
          );
        }))}
        <span className="fir-trunk" aria-hidden="true" style={{ top: firY(FIR_TREE_ROWS) - FIR_TRUNK - 6 }} />
      </div>
    </div>
    <p className="fir-hint">{lit ? "Tap the star to turn the lights off" : "Tap the star to light up the tree"}</p>
    </>
  );
}

function Sparkles() {
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia("(hover:hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0;
    const move = (e: MouseEvent) => {
      const now = Date.now();
      if (now - last < 70) return;
      last = now;
      const s = document.createElement("span");
      s.className = "spk";
      s.textContent = Math.random() > 0.5 ? "✦" : "·";
      s.style.left = e.clientX + "px";
      s.style.top = e.clientY + "px";
      s.style.setProperty("--dx", (Math.random() * 30 - 15) + "px");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 900);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return null;
}

/* ---------------------------------------------------------------------
   BOOKING (change these few lines to change the rules)
   --------------------------------------------------------------------- */
const CALL_PRICE = "€250";                 // price of one 1-hour call
const CALL_HOURS = [14, 15, 16];           // call start times, France time (add 18, 19 later if you like)
const CALL_DAYS = [2, 3, 4];               // Tuesday, Wednesday, Thursday (0 = Sunday ... 6 = Saturday)
const NOTICE_HOURS = 24;                   // calls must be booked at least 24 hours ahead
const PAY_LINK = "https://paypal.me/MariamCh27/250EUR";   // PayPal link with the amount filled in
const MONTHS_AHEAD = 2;                    // how many months forward people can browse
const callTopics = ["Brand collaboration", "UGC strategy for my brand", "Content operations and workflow", "Something else"];
const includes = ["One hour, one to one, by video call", "Your goals, product and timeline reviewed", "Concept ideas and a clear next step", "A short summary sent to you by email"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEK_HEAD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function hashOf(str: string) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const pad = (n: number) => String(n).padStart(2, "0");
/* "now" in France, as plain numbers */
function parisNow() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const g = (t: string) => Number(p.find((x) => x.type === t)?.value);
  return new Date(g("year"), g("month") - 1, g("day"), g("hour") % 24, g("minute"));
}
/* Closed: 25 and 26 December and 1 January. */
const isBreak = (m: number, d: number) => (m === 11 && (d === 25 || d === 26)) || (m === 0 && d === 1);
/* Extra holiday days that are open for calls on any weekday: 23, 24 and 27 to 31 December (edit this list to change them) */
const isHolidayOpen = (m: number, d: number) => m === 11 && [23, 24, 27, 28, 29, 30, 31].includes(d);
const isCallDay = (y: number, m: number, d: number) => isHolidayOpen(m, d) || (CALL_DAYS.includes(new Date(y, m, d).getDay()) && !isBreak(m, d));
/* Which call times already look taken on a day (the same for every visitor).
   In some weeks one of Tue/Wed/Thu is fully booked, in others two; other days have 0 to 2 times taken. */
function takenHours(y: number, m: number, d: number) {
  const dt = new Date(y, m, d), dow = dt.getDay();
  if (isHolidayOpen(m, d)) {   // holiday days always keep 2 or 3 times open
    const hk = `${y}-${pad(m + 1)}-${pad(d)}`;
    return [...CALL_HOURS].sort((p, q) => hashOf(hk + p) - hashOf(hk + q)).slice(0, hashOf(hk) % 2);
  }
  const week = Math.floor(dt.getTime() / 604800000);
  if (hashOf("wk" + week + "a") % 3 === 0 && dow === CALL_DAYS[hashOf("wk" + week) % CALL_DAYS.length]) return CALL_HOURS;
  if (hashOf("wk" + week + "b") % 2 === 0 && dow === CALL_DAYS[(hashOf("wk" + week) + 1) % CALL_DAYS.length]) return CALL_HOURS;
  const k = `${y}-${pad(m + 1)}-${pad(d)}`;
  return [...CALL_HOURS].sort((p, q) => hashOf(k + p) - hashOf(k + q)).slice(0, hashOf(k) % 3);
}
/* a calendar file the visitor can add to their own calendar (Paris time) */
function icsHref(y: number, m: number, d: number, h: number) {
  const s = `${y}${pad(m + 1)}${pad(d)}T${pad(h)}0000`, e = `${y}${pad(m + 1)}${pad(d)}T${pad(h + 1)}0000`;
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Maarch27//Booking//EN", "BEGIN:VEVENT", `UID:${s}@maarch27`, "DTSTAMP:20260101T000000Z", `DTSTART;TZID=Europe/Paris:${s}`, `DTEND;TZID=Europe/Paris:${e}`, "SUMMARY:Call with Mariam (Maarch27)", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  return "data:text/calendar;charset=utf8," + encodeURIComponent(body);
}

function Booking() {
  const [now, setNow] = useState<Date | null>(null);
  const [off, setOff] = useState(0);
  const [pick, setPick] = useState<{ y: number; m: number; d: number } | null>(null);
  const [hour, setHour] = useState<number | null>(null);
  const [f, setF] = useState({ name: "", email: "", brand: "", topic: callTopics[0], notes: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");
  const [done, setDone] = useState<null | { label: string; ics: string }>(null);
  useEffect(() => { setNow(parisNow()); }, []);
  if (!now) return <div className="bk" aria-label="Booking calendar" />;

  const view = new Date(now.getFullYear(), now.getMonth() + off, 1);
  const y = view.getFullYear(), m = view.getMonth();
  const lead = (view.getDay() + 6) % 7;                       // Monday first
  const dim = new Date(y, m + 1, 0).getDate();
  const earliest = now.getTime() + NOTICE_HOURS * 3600000;
  const freeHours = (yy: number, mm: number, d: number) =>
    isCallDay(yy, mm, d)
      ? CALL_HOURS.filter((h) => !takenHours(yy, mm, d).includes(h) && new Date(yy, mm, d, h).getTime() >= earliest)
      : [];
  const dayName = (yy: number, mm: number, d: number) => new Date(yy, mm, d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const label = pick && hour !== null ? `${dayName(pick.y, pick.m, pick.d)}, ${hour}:00 to ${hour + 1}:00 (France time)` : "";
  const step = pick === null ? 1 : hour === null ? 2 : 3;
  const go = (n: number) => { setOff(n); setPick(null); setHour(null); setStatus("idle"); setDone(null); };

  const submit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (status === "sending" || !pick || hour === null) return;
    setStatus("sending");
    try {
      await sendInquiry(
        { Name: f.name, email: f.email, "Brand / company": f.brand, "Call topic": f.topic, "Booking": `CALL ${label}, ${CALL_PRICE}, awaiting payment`, "Notes": f.notes || "None" },
        `BOOKING REQUEST: ${dayName(pick.y, pick.m, pick.d)} ${hour}:00 (France time)`,
      );
      setDone({ label, ics: icsHref(pick.y, pick.m, pick.d, hour) });
      setStatus("sent");
      setF({ name: "", email: "", brand: "", topic: callTopics[0], notes: "" });
      setPick(null); setHour(null);
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : "");
      setStatus("error");
    }
  };

  return (
    <div className="bk rv">
      <div className="bk-cal">
        <div className="bk-head">
          <button type="button" onClick={() => go(off - 1)} disabled={off === 0} aria-label="Previous month">‹</button>
          <h3>{MONTH_NAMES[m]} <span className="gold">{y}</span></h3>
          <button type="button" onClick={() => go(off + 1)} disabled={off >= MONTHS_AHEAD} aria-label="Next month">›</button>
        </div>
        <div className="bk-grid" role="grid">
          {WEEK_HEAD.map((w) => <span className="bk-w" key={w}>{w}</span>)}
          {Array.from({ length: lead }, (_, i) => <span key={"e" + i} />)}
          {Array.from({ length: dim }, (_, i) => {
            const d = i + 1;
            const past = new Date(y, m, d, 23).getTime() < now.getTime();
            const callDay = isCallDay(y, m, d);
            const brk = isBreak(m, d) && !past;
            const free = past ? [] : freeHours(y, m, d);
            const allTaken = callDay && !past && !brk && takenHours(y, m, d).length === CALL_HOURS.length;
            const today = off === 0 && d === now.getDate();
            const sel = pick && pick.y === y && pick.m === m && pick.d === d;
            if (free.length) return <button type="button" key={d} className={`bk-d open${sel ? " on" : ""}`} onClick={() => { setPick({ y, m, d }); setHour(null); setStatus("idle"); setDone(null); }} aria-label={`Choose a time on ${dayName(y, m, d)}`}><b>{d}</b><i>{free.length} {free.length === 1 ? "time" : "times"}</i></button>;
            return <div key={d} className={`bk-d ${brk ? "brk" : allTaken || (callDay && !past) ? "booked" : "off"}${today ? " today" : ""}`} aria-label={`${dayName(y, m, d)}, not available`}><b>{d}</b><i>{brk ? "❄" : allTaken ? "Booked" : callDay && !past ? "Full" : ""}</i></div>;
          })}
        </div>
        <ul className="bk-legend"><li><i className="lg open" />Open</li><li><i className="lg booked" />Booked</li><li><i className="lg off" />Not available</li></ul>
        <p className="bk-note">Calls on Tuesday, Wednesday and Thursday, {CALL_HOURS[0]}:00 to {CALL_HOURS[CALL_HOURS.length - 1] + 1}:00 France time. Holiday special: also open 23, 24 and 27 to 31 December. Book at least 24 hours ahead. Closed 25 and 26 December and 1 January.</p>
      </div>

      <aside className="bk-side" aria-live="polite">
        <ol className="bk-steps">
          {["Day", "Time", "Details"].map((t, i) => <li key={t} className={step === i + 1 ? "now" : step > i + 1 || done ? "ok" : ""}><b>{i + 1}</b>{t}</li>)}
        </ol>

        {done ? (
          <div className="bk-done">
            <p className="bk-star" aria-hidden="true">✦</p>
            <h3>Request received</h3>
            <p>{done.label}</p>
            <p className="bk-small">{PAY_LINK ? `Pay ${CALL_PRICE} to confirm your spot. I will send you the call link by email after payment.` : `I will email you the payment link (${CALL_PRICE}) to confirm your spot, then the call link.`}</p>
            {PAY_LINK && <a className="btn gold-btn" href={PAY_LINK} target="_blank" rel="noreferrer">Pay {CALL_PRICE} to confirm ↗</a>}
            <a className="bk-ics" href={done.ics} download="call-with-mariam.ics">Add to my calendar</a>
          </div>
        ) : step === 1 ? (
          <div className="bk-intro">
            <p className="bk-price"><b className="gold">{CALL_PRICE}</b><span>per 1 hour call</span></p>
            <ul>{includes.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="bk-small">Choose a day on the calendar to see the times.</p>
          </div>
        ) : step === 2 && pick ? (
          <div className="bk-times">
            <h3>{dayName(pick.y, pick.m, pick.d)}</h3>
            <p className="bk-small">Pick a time, France time. Each call is one hour.</p>
            <div>{freeHours(pick.y, pick.m, pick.d).map((h) => <button type="button" key={h} onClick={() => setHour(h)}>{h}:00</button>)}</div>
          </div>
        ) : (
          <form className="bk-form" onSubmit={submit}>
            <p className="bk-sel"><span>Your call</span>{label}<b>{CALL_PRICE}</b><button type="button" onClick={() => setHour(null)}>Change time</button></p>
            <label>Your name<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
            <label>Email<input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
            <label>Brand or company<input required value={f.brand} onChange={(e) => setF({ ...f, brand: e.target.value })} autoComplete="organization" /></label>
            <label>What is the call about?<select value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>{callTopics.map((t) => <option key={t}>{t}</option>)}</select></label>
            <label>Anything I should know?<textarea rows={3} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} placeholder="Product, goal, launch date…" /></label>
            <button className="btn gold-btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : `Request this call · ${CALL_PRICE}`}</button>
            <p className="bk-small">You pay after I confirm. Nothing is charged on this page.</p>
            {status === "error" && (
              <p className="bk-err" role="alert">Sorry, it didn’t go through{errMsg ? ` (${errMsg})` : ""}. Please email me at <a href={`mailto:${email}?subject=${encodeURIComponent("Call request: " + label)}`}>{email}</a>.</p>
            )}
          </form>
        )}
      </aside>
    </div>
  );
}

/* A designed cover for reels (shown instead of loading Instagram until pressed). */
/* 31-day Christmas + New Year advent calendar. Reel doors open the real campaign. */
/* Calendar: a door is open when its day has started in France (or tomorrow's, once it is evening). Every open door shows a real reel or post. 24 and 31 are gold. */
const PEEK_DOORS = [10, 13, 16, 19, 21, 26, 29];   // a few closed doors show a dim photo teaser
function Advent({ items, onPlay }: { items: Reel[]; onPlay: (r: Reel) => void }) {
  const [today, setToday] = useState(0);   // 0 until the page knows the date
  useEffect(() => {
    const n = parisNow();
    const d = n.getFullYear() > 2026 || (n.getFullYear() === 2026 && n.getMonth() === 11 && n.getDate() >= 31) ? 31 : n.getFullYear() === 2026 && n.getMonth() === 11 ? Math.min(31, n.getDate() + 1) : 0;
    setToday(d);
  }, []);
  const pool = items;
  const reelFor = (d: number) => pool.length ? pool[(d * 7) % pool.length] : undefined;
  return (
    <div className="adv" role="list" aria-label="Christmas and New Year calendar">
      {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
        const isOpen = d <= today;
        const r = reelFor(d);
        if (d === 24 || d === 31) return <a key={d} role="listitem" className="door gold-door" href="#book"><i className="gift" aria-hidden="true">{d === 24 ? "🎁" : "🥂"}</i><b>{d}</b><small>{d === 24 ? "Book a call" : "Happy New Year"}</small></a>;
        if (r && (isOpen || PEEK_DOORS.includes(d))) return (
          isOpen ? (
            <a key={d} role="listitem" className="door photo" href={igUrl(r)} target="_blank" rel="noreferrer" onClick={(e) => { e.preventDefault(); onPlay(r); }} aria-label={`Day ${d}: ${r.title}`}>
              <ReelCover r={r} /><b>{d}</b><span className="play" aria-hidden="true">▶</span>
            </a>
          ) : (
            <div key={d} role="listitem" className="door photo peek" aria-label={`Door ${d} opens soon`}>
              <ReelCover r={r} /><b>{d}</b>
            </div>
          )
        );
        return (
          <div key={d} role="listitem" className={`door${d >= 25 ? " ny" : ""}`}><b>{d}</b><i aria-hidden="true">✦</i></div>
        );
      })}
    </div>
  );
}

function ReelCover({ r }: { r: Reel }) {
  return (
    <span className="rcover">
      <Img src={P(coverOf(r))} alt="" className="rimg" pos="center 22%" />
      <Img src={`/reels/${r.id}.jpg`} alt="" className="rimg" />
      <span className="rtag">{r.tag ?? (r.type === "p" ? "Post" : "Reel")}</span>
      <span className="rtitle">{r.title}</span>
    </span>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */
export default function Home() {
  const [files, setFiles] = useState<string[] | null>(null);
  const [cat, setCat] = useState<Cat>("Christmas");
  const [lb, setLb] = useState<null | { items: string[]; i: number }>(null);
  const [reel, setReel] = useState<null | Reel>(null);
  const [bad, setBad] = useState<Record<string, true>>({});
  const [noShot, setNoShot] = useState<Record<string, true>>({});
  const [f, setF] = useState({ name: "", email: "", brand: "", type: projectTypes[0], date: "", details: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    let live = true;
    fetch("/image/index.json").then((r) => (r.ok ? r.json() : Promise.reject())).then((j) => live && Array.isArray(j) && setFiles(j as string[])).catch(() => {});
    return () => { live = false; };
  }, []);

  // soft reveal on scroll: items in the same row arrive one after another,
  // photos added later (gallery) are picked up too, floating photos drift with the scroll
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new WeakSet<Element>();
    const io = "IntersectionObserver" in window
      ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io?.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
      : null;
    const watch = () => document.querySelectorAll(".rv").forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains("rv")) : [];
      (el as HTMLElement).style.setProperty("--d", `${Math.min(sibs.indexOf(el), 6) * 0.09}s`);
      if (io) io.observe(el); else el.classList.add("in");
    });
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = root.scrollHeight - innerHeight;
        root.style.setProperty("--prog", String(max > 0 ? scrollY / max : 0));
        if (still) return;
        document.querySelectorAll<HTMLElement>(".fl").forEach((f) => {
          const r = f.getBoundingClientRect();
          f.style.setProperty("--py", `${((r.top + r.height / 2 - innerHeight / 2) * -0.08).toFixed(1)}px`);
        });
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io?.disconnect(); mo.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // hero numbers count up once
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const t0 = performance.now() + 700;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 1600)), e = 1 - Math.pow(1 - k, 3);
      els.forEach((el) => { el.textContent = Math.round(Number(el.dataset.count) * e) + (el.dataset.suffix ?? ""); });
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const step = (d: number) => setLb((s) => (s ? { ...s, i: (s.i + d + s.items.length) % s.items.length } : s));
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setLb(null); setReel(null); }
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);

  const gallery = (() => {
    const all = (files ?? KNOWN).filter((n) => !USED.has(n) && !bad[n]);
    const first = GALLERY_FIRST.filter((n) => all.includes(n));
    return [...first, ...all.filter((n) => !first.includes(n))];
  })();
  const openPhotos = (list: string[], name: string) => setLb({ items: list.map(P), i: Math.max(0, list.indexOf(name)) });

  const world = (cat === "Christmas" ? reels.filter((r) => r.xmas) : reels.filter((r) => r.cat === cat)).slice().sort(newest);
  const xmasReels = reels.filter((r) => r.xmas).slice().sort(newest);

  const send = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await sendInquiry(
        { Name: f.name, email: f.email, "Brand / company": f.brand, "Project type": f.type, "Preferred date": f.date || "Flexible", "Project details": f.details },
        `New collaboration inquiry: ${f.brand}`,
      );
      setStatus("sent");
      setF({ name: "", email: "", brand: "", type: projectTypes[0], date: "", details: "" });
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : "");
      setStatus("error");
    }
  };

  return (
    <main className="site">
      <Shapes />
      <div className="pattern" aria-hidden="true" />
      <div className="glitter" aria-hidden="true" />
      <Sparkles />
      <StickyCta />
      <header className="top">
        <a href="#home" className="logo">Maarch<span className="gold sub">27</span></a>
        <nav aria-label="Main"><a href="#home">Calendar</a><a href="#about">About</a><a href="#worlds">Work</a><a href="#services">Services</a><a href="#contact">Contact</a></nav>
        <a className="pill" href="#book">Book a call</a>
      </header>

      <div className="prog" aria-hidden="true" />
      {/* HERO: the 31-day calendar */}
      <section className="xmas first" id="home">
        <span id="christmas" aria-hidden="true" />
        <div className="head">
          <div>
            <h1 className="sr">Mariam Ch, UGC creator</h1>
            <p className="eyebrow">UGC creator · Christmas 2026</p>
            <h2>31 days of <em className="gold">Maarch.</em></h2>
            <p className="lede">Open a door and watch a real campaign. Beauty, gifts, fashion and cozy days, made for your Christmas and New Year launch.</p>
            <p className="xm-facts"><b>150K</b> followers <span>·</span> <b>500+</b> brands <span>·</span> <b>1.5M</b> top reel <span>·</span> limited spots</p>
            <div className="actions"><a className="btn gold-btn" href="#book">Open door 24 · Book a call</a><a className="btn line" href="#worlds">See my work</a></div>
          </div>
        </div>
        <Advent items={reels.slice().sort(newest)} onPlay={setReel} />
      </section>

      {/* BRANDS */}
      <section className="trusted">
        <Float src="shoes-italo.jpg" side="l" shape={4} />
        <div className="head rv"><div><p className="no">✦ Brands</p><h2>Worked with <em className="gold">500+ brands.</em></h2></div><p>A few of the names I’ve created for, from global beauty houses to new launches.</p></div>
        <BrandTree items={[...brands.map(([n, f]) => [n, f] as [string, string | null]), ...wordBrands.map((n) => [n, null] as [string, string | null])]} />
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="cluster rv" aria-label="Photos of Mariam">
          <div className="glow g2" aria-hidden="true" />
          {ABOUT.map((n, i) => (
            <div key={n} className={`cl cl${i + 1}`}><Img src={P(n)} alt={`Mariam, photo ${i + 1}`} pos="center 20%" /></div>
          ))}
        </div>
        <div className="rv">
          <p className="no">01 · About me</p>
          <h2>A lifestyle creator who turns real moments into <em className="gold">campaigns that perform.</em></h2>
          <p>I’m Mariam, a creator and graphic designer based between the USA and France. For 4+ years I’ve made lifestyle content for beauty, skincare, fashion, travel, tech and everyday brands, from fast-growing startups to international names.</p>
          <p>I don’t just film a product. I plan the strategy, set up the scene in my own studio or out in real life, write the hook, film, edit and voice it myself. Every video is built to feel genuine, because that’s what makes people watch, trust and buy.</p>
          <ul className="facts">{facts.map(([v, l]) => <li key={l}><b className="gold">{v}</b><span>{l}</span></li>)}</ul>
          <ul className="tags">{skills.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </section>

      {/* WHY ME */}
      <section className="why" id="why">
        <Float src="cerave.jpg" side="r" shape={1} />
        <div className="head rv"><div><p className="no">03 · Why me</p><h2>Why <em className="gold">me?</em></h2></div><p>Because content that feels real performs better.</p></div>
        <ol className="reasons">{why.map((w, i) => (
          <li key={w.t} className="rv">
            <span className="num gold">0{i + 1}</span>
            <div><h3>{w.t}</h3><p>{w.d}</p></div>
          </li>
        ))}</ol>

        <div className="process rv">
          <h3>How we work <em className="gold">together</em></h3>
          <ol>{steps.map(([t, d], i) => <li key={t}><b className="gold">0{i + 1}</b><h4>{t}</h4><p>{d}</p></li>)}</ol>
        </div>
      </section>

      {/* RECEIPTS */}
      <section className="proof" id="proof">
        <Float src="clarins.jpg" side="l" shape={3} />
        <div className="head rv"><div><p className="no">04 · Proof</p><h2>Proof, <em className="gold">not promises.</em></h2></div><p>My real profiles and the words brands have sent me after working together.</p></div>
        <div className="proof-top rv">
          <div className="plats">
            {[{ n: "Instagram", s: "/stats/instagram.jpg", c: "150K followers" }, { n: "TikTok", s: "/stats/tiktok.jpg", c: "Fashion · Beauty · Lifestyle" }].map((p) => !noShot[p.n] && (
              <button key={p.n} className="pshot" onClick={() => setLb({ items: [p.s], i: 0 })} aria-label={`Open ${p.n} screenshot`}>
                <Img src={p.s} alt={`${p.n} profile`} pos="top" onFail={() => setNoShot((s) => ({ ...s, [p.n]: true }))} />
                <span>{p.n}<small>{p.c}</small></span>
              </button>
            ))}
          </div>
          <div className="aud">
            <h3>My audience</h3>
            <div className="donuts">
              {[{ v: 70, b: "70%", l: "women" }, { v: 95, b: "95%", l: "USA & Europe" }].map((a) => (
                <div key={a.l} className="donut"><i style={{ background: `conic-gradient(var(--gold-d) ${a.v * 3.6}deg, rgba(90,34,39,.12) 0)` }}><b>{a.b}</b></i><span>{a.l}</span></div>
              ))}
            </div>
          </div>
        </div>
        <h3 className="sub rv">What brands say</h3>
        <div className="quotes rv">{quotes.map((x) => (
          <figure key={x.by} className="quote"><span className="qm gold" aria-hidden="true">“</span><blockquote>{x.q}</blockquote><figcaption>{x.by}</figcaption></figure>
        ))}</div>
      </section>

      {/* PICK A WORLD */}
      <section className="worlds" id="worlds">
        <div className="head rv"><div><p className="no">05 · Campaigns</p><h2>Pick a world. <em className="gold">Press play.</em></h2></div><p>Choose a category and press play on a real campaign from my Instagram.</p></div>
        <div className="chips" role="tablist">{cats.map((c) => <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}</div>
        <div className="mosaic" key={cat}>
          {world.map((r) => (
            <button key={r.id} className="tile reel" onClick={() => setReel(r)} aria-label={`Play ${r.title}`}><ReelCover r={r} /><span className="play" aria-hidden="true">▶</span></button>
          ))}
        </div>
      </section>

      {/* MY CREATIVE WORK */}
      <section className="work" id="work">
        <div className="head rv"><div><p className="no">06 · Portfolio</p><h2>My creative <em className="gold">work.</em></h2></div><p>More of the content I create, from beauty rituals to city days. Hover to pause, tap a photo to see it larger.</p></div>
        <div className="film rv" aria-label="Portfolio photos">
          {[0, 1].map((row) => {
            const list = gallery.filter((_, i) => i % 2 === row);
            return (
              <div className={`film-row${row ? " back" : ""}`} key={row}>
                {[...list, ...list].map((n, i) => (
                  <button key={n + i} className="g" onClick={() => openPhotos(gallery, n)} aria-label={`Open ${n}`} tabIndex={i < list.length ? 0 : -1} aria-hidden={i >= list.length || undefined}>
                    <Img src={P(n)} alt="Mariam portfolio photo" onFail={() => setBad((s) => ({ ...s, [n]: true }))} />
                  </button>
                ))}
              </div>
            );
          })}
        </div>
        <div className="film-more rv"><button className="btn line" onClick={() => gallery[0] && openPhotos(gallery, gallery[0])}>See all {gallery.length} photos</button></div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <Float src="watch-hand.jpg" side="r" shape={1} />
        <div className="head rv"><div><p className="no">08 · Services</p><h2>The atelier <em className="gold">of content.</em></h2></div><p>A bespoke offering for beauty, fashion, tech and lifestyle brands. Packages depend on scope and usage rights, so tell me the goal and I’ll shape the format and quote.</p></div>
        <ul>{services.map(([t, d, inc], i) => (
          <li key={t} className="rv"><span className="n gold">{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}<small>{inc}</small></p>
            <a href={`mailto:${email}?subject=${encodeURIComponent("Enquiry: " + t)}`} aria-label={`Ask about ${t}`}>Ask about this ↗</a></li>
        ))}</ul>
        <div className="faq">
          <h3 className="rv">Good to <em className="gold">know.</em></h3>
          {faq.map(([q, an]) => <details className="rv" key={q}><summary>{q}</summary><p>{an}</p></details>)}
        </div>
      </section>

      {/* BOOK */}
      <section className="book" id="book">
        <Float src="tripod-bags.jpg" side="l" shape={2} />
        <div className="head rv"><div><p className="no">09 · Booking</p><h2>Book a <em className="gold">call.</em></h2></div><p>One hour with me to plan your campaign, your UGC strategy or your content operations. Choose a day, send the request, and pay to lock in your time.</p></div>
        <Booking />
        <p className="bk-alt rv">Rather write first? <a href="#contact">Send me a brief</a>, it is free and I reply within 48 hours.</p>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="cwrap">
          <div><p className="no">10 · Business inquiries</p><h2>Let’s create something <em className="gold">unforgettable.</em></h2>
            <p>Share the product, the goal and the timeline. Tell me about your brand and I’ll take it from there.</p>
            <a className="mail" href={`mailto:${email}`}>{email}</a>
            <ul className="soc">{social.map((s) => <li key={s.name}><a href={s.url} target={s.icon === "mail" ? undefined : "_blank"} rel="noreferrer" aria-label={s.name}><Icon name={s.icon} /><span>{s.name}</span></a></li>)}</ul>
          </div>
          <form onSubmit={send}>
            <label>Your name<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
            <label>Email address<input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
            <label>Brand or company<input required value={f.brand} onChange={(e) => setF({ ...f, brand: e.target.value })} autoComplete="organization" /></label>
            <label>Project type<select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>{projectTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
            <label>Preferred date<input value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} placeholder="Optional: when would you like to start?" /></label>
            <label>Project details<textarea required rows={5} value={f.details} onChange={(e) => setF({ ...f, details: e.target.value })} placeholder="Product, goal, timeline, usage rights…" /></label>
            <button className="btn gold-btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"}</button>
            {status === "sent" && <p className="fmsg ok" role="status">Thank you! Your inquiry was sent. I reply within 48 hours.</p>}
            {status === "error" && (
              <p className="fmsg err" role="alert">
                Sorry, it didn’t go through{errMsg ? ` (${errMsg})` : ""}. You can{" "}
                <a href={`mailto:${email}?subject=${encodeURIComponent("Collaboration inquiry: " + f.brand)}&body=${encodeURIComponent(`Name: ${f.name}\nEmail: ${f.email}\nBrand: ${f.brand}\nProject type: ${f.type}\nPreferred date: ${f.date || "Flexible"}\n\n${f.details}`)}`}>open it in your email app</a>{" "}
                or write to <a href={`mailto:${email}`}>{email}</a>.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="foot">
        <a href="#home" className="logo">Maarch<span className="gold sub">27</span></a>
        <ul className="icons">{social.map((s) => <li key={s.name}><a href={s.url} target={s.icon === "mail" ? undefined : "_blank"} rel="noreferrer" aria-label={s.name}><Icon name={s.icon} /><span>{s.name}</span></a></li>)}</ul>
        <small>© {new Date().getFullYear()} Maarch27</small>
      </footer>

      {lb && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Viewer" onClick={() => setLb(null)}>
          <Img src={lb.items[lb.i]} alt="Enlarged view" className="big" />
          <button className="x" aria-label="Close">×</button>
          {lb.items.length > 1 && (<>
            <button className="nav prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
            <button className="nav next" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
          </>)}
        </div>
      )}
      {reel && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={reel.title} onClick={() => setReel(null)}>
          <div className="frame" onClick={(e) => e.stopPropagation()}>
            <a className="watch" href={igUrl(reel)} target="_blank" rel="noreferrer">▶ Watch on Instagram</a>
            <div className="vid" style={{ backgroundImage: `url(${P(coverOf(reel))})` }}>
              <iframe src={`${igUrl(reel)}embed`} title={reel.title} allowFullScreen loading="eager" />
            </div>
          </div>
          <button className="x" aria-label="Close" onClick={() => setReel(null)}>×</button>
        </div>
      )}
    </main>
  );
}
