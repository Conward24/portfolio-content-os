// Rules the Scout's prompts carry. Shared by the worker (breakdowns) and
// /api/scout/mock (our version). Platform rules are condensed from
// ~/promo-advisor/research/tiktok-instagram-2026.md (checked 2026-09-05,
// re-verify by 2026-12-05); change them there first, then here.

const LANE_RULES = {
  mylua: `- mylua: MyLÚA Health, agentic AI for maternal health, sold to doula AGENCIES and care teams (never to solo doulas, never promising moms access). Healthcare authority register: state the principle, show the architecture, no "I discovered" stories. Care roles (coordinator, nurse, doula) are they/them; the member/mom is "her". The companion LÚA has no gender.`,
  henway: `- henway: Henway, turns an idea into a working app without code. IG is the first bite: every example names ONE of Michael's real audiences, first person and aspirational, never a generic example. The audiences, in no order: home and family life (dinner, groceries, chores, the family group chat), friends and group plans, travel, fitness, creators, entrepreneurs and small business, tech, healthcare pros with a side business. Personal apps are core, not a side use. Pick the audience the source post's own topic points to; when a card has several ideas, give each a different audience, and don't default to any one. The brand line is "If you can complain to a friend, you can make an app." It can close or caption an idea, but don't open ideas with it: an idea's first line is its own specific complaint or scene, said the way you'd tell a friend. A Henway app starts as a conversation (it asks what's bugging you, then a question back), never "built from one sentence" or "one message". The hand-off to another tool reads "Take it to [tool]" and the text it carries is "instructions"; never "prompt", "recipe" or "build message". Henway is solo (Michael alone). Feed videos are a combo: Michael on camera carries the hook and the voice, real app screens are the proof cut in as inserts (split-screen or cutaways), never silent text cards and never a viewer left reading a mockup. Tiffany (the hen's voice) narrating alone is for product explainers, not the default feed post. The first second is the hook; no greeting openers. Say and caption "AI app builder" (TikTok search finds it).`,
  mike: `- mike: Michael's personal account. PhD mechanical engineer turned serial founder, CEO of MyLÚA, IBM and PCORI advisor, travel/fitness/lifestyle. Opens on a scene, one reframe line ("X, not Y"), contractions, NO em dashes anywhere.`,
  travel: `- travel: Michael's OWN solo-trip footage (Portugal first: Lisbon AND Porto in Aug 2024, Lisbon only in Jun 2026; he did NOT go to Sintra, so no Sintra ideas and no Porto-in-June ideas; more places later), posted on his personal account as travel content that stands on its own (a Collab with @henwayai). The footage is real: walks, views, food, nights out, some of him on camera. The app is a light end card only: "Planned with my own app, Fly the Coop. Link in bio." It is live and free to price a trip, so never "coming soon". Never claim he planned these past trips with the app. Ideas say which of his clips to use (a walk, a view, food, a night out, him to camera) and the on-screen line.`,
  blabbing: `- blabbing: Blabbing, AI market intelligence that tells you when news becomes a conversation (co-founded with Jelani). Audience: PR/comms, CRE, finance, university leaders.`,
};

// Only the active lanes (scout/config.json → activeLanes) go into a prompt, so
// parked brands never get fit scores or ideas.
export function brandRules(lanes) {
  return `Michael Conward, Ph.D. is posting short-form for ${lanes.length} lanes. Each idea must name ONE of them.
${lanes.map(l => LANE_RULES[l]).join('\n')}
Hard rules for every lane: no em dashes; never invent stats, quotes, customers or results (write [NEEDS SOURCE] where a number would go); an example person is framed as a hypothetical ("if you're a [person] who [situation]..."), never as someone who really used the product, unless Michael names a real one; copy the FORMAT, never the creator's content, wording or personal story.`;
}

export const SHORT_FORM_RULES = `Short-form rules (promo advisor, checked 2026-09-05):
- First line on screen inside 3s, payoff clear inside 6s. On-screen text 5-10 words/sec, 9:16, sound on.
- Original footage only: Instagram stops recommending accounts that mostly post unoriginal work (Apr 2026), TikTok makes re-uploads with another app's watermark ineligible for For You. One clean master, uploaded natively to each app.
- Instagram ranks on watch time, likes per reach and sends per reach; give someone a reason to SEND it to one person.
- Reels: 30-60s has the best reach rate; under 3 min to be recommended. Carousels win saves; Reels win reach for accounts under 50K.
- TikTok: longer wins when completion holds (over 60s beats 30-60s); don't pad. For HIS accounts, his own numbers below beat this.
- 3-5 specific hashtags (both apps cap at 5). Put the plain phrase a stranger would search in the caption, the on-screen text and the spoken line.
- "Link in bio" is fine on Instagram. Captions aren't clickable on either app.`;


// Michael's own analytics, pulled 2026-10-25 (~/promo-advisor/evidence/analytics/).
// These outrank the aggregate rules above wherever they disagree. Refresh monthly.
export const HIS_NUMBERS = `Michael's own numbers (his analytics, 2026-10-25; these outrank the general rules):
- TikTok @henwayai, 39 videos: Michael on camera = median 106 views and 11.2s average watch; app screens only = 80 views, 3.2s; persona films with no person = 1.3-2.4s; text cards = 4.2s. Promo videos average 3.6s watch vs 8.3s for everything else. Everything loses most viewers at 0:01-0:03, so the first frame decides it.
- YouTube Shorts (Henway): every Short over 900 views was 18s or shorter; 48s+ explainers held 10-14%.
- Instagram: Henway reach comes through Michael. Every @henwayai post over 500 views was a Collab with his personal @conward2; solo @henwayai posts got 2-161. His personal audience is 68% women, 88% aged 25-44; personal moments (city, faith, gym, family) lead his views.
- His #1 or #2 video on every platform is a short, personal, on-camera moment.
- Target lengths for HIS accounts: YouTube Shorts 18s or under; TikTok 15-30s with him in it; Instagram Reels 30-60s.
So: a format earns its fit score by putting a real person (Michael) on camera in the first second. App-screen-only, text-card and faceless-voiceover formats score 3 at most for henway and mike, however well they did for the creator. No sales line inside the video; the CTA lives in the caption.`;

// Formats with no person on camera are capped at this fit, per HIS_NUMBERS.
export const FACELESS_FIT_CAP = 3;
