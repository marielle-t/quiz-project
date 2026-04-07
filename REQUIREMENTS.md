# What Distance Runner Are You? — Quiz Requirements

## Overview
A personality quiz that reveals which type of distance runner you are based on lifestyle and personality questions. Results show all four runner types with percentages.

---

## Runner Personality Types

1. **The Ultramarathoner**
   - Distance: 50K+
   - Tagline: "Pain is just a number"
   - Image: `public/ultramarathoner.jpg`

2. **The Marathon Chaser**
   - Distance: 26.2 miles
   - Tagline: "The classic distance for a reason"
   - Image: `public/marathon.jpg`

3. **The Half Marathon Sweet Spotter**
   - Distance: 13.1 miles
   - Tagline: "Hard enough to brag, smart enough to recover"
   - Image: `public/halfmarathon.jpg`

4. **The Social Runner**
   - Distance: Doesn't matter — it's about the people
   - Tagline: "The miles are just the excuse"
   - Image: `public/social-runner.jpg`

---

## Result Display Style
**Show all percentages** — display all four runner types with their percentage breakdown at the end. Example: "You're 50% Marathon Chaser, 30% Social Runner, 20% Half Marathon Sweet Spotter, 0% Ultramarathoner."

---

## Visual Style
- Base: **Playful & Colorful** (Style 1)
- Colors: **Brighter than the preview** — more vivid purples, blues, and accent colors
- Rounded cards, fun fonts (Nunito or similar)
- Progress bar showing question number
- Clean white cards on a colorful gradient background

---

## Images
- ✅ Images downloaded to `public/` folder
- Placeholder images from picsum.photos (800x600 JPEGs) — can be swapped for real running/beer photos during iteration
- No icons or emojis on answer options — text only

---

## Quiz Questions

Each answer maps to one of the four runner types: **U** = Ultramarathoner, **M** = Marathon Chaser, **H** = Half Marathon Sweet Spotter, **S** = Social Runner

**Q1: What does your ideal Saturday morning look like?**
- A) Up at 5am, headlamp on, trails before sunrise → **U**
- B) Race-day alarm, city streets, thousands of people → **M**
- C) Group run, then straight to brunch → **S**
- D) A crisp 13.1 and home by noon → **H**

**Q2: How do you feel about rest days?**
- A) What's a rest day? → **U**
- B) Necessary evil — I'm already planning the next long run → **M**
- C) Love them — more time to make plans with friends → **S**
- D) One or two a week feels perfect → **H**

**Q3: What's your relationship with your running watch?**
- A) It's basically a life support system → **U**
- B) I check my pace every mile, obsessively → **M**
- C) I wear it so people know I run → **S**
- D) I glance at it occasionally → **H**

**Q4: Pick your ideal vacation:**
- A) A multi-day hut-to-hut trail adventure → **U**
- B) A trip timed around a destination marathon → **M**
- C) Somewhere with great restaurants and good company → **S**
- D) A mix of exploring and actual relaxing → **H**

**Q5: How do you describe running to non-runners?**
- A) "It's a lifestyle. You wouldn't understand." → **U**
- B) "I'm training for a marathon" — always → **M**
- C) "It's mostly an excuse to hang out" → **S**
- D) "It's a great workout that doesn't take over your life" → **H**

**Q6: What's in your post-run bag?**
- A) Blister kit, salt tabs, a second lunch → **U**
- B) Foam roller, compression socks, recovery shake → **M**
- C) A change of clothes and your brunch reservation → **S**
- D) Just a towel, honestly → **H**

---

## Scoring Logic
- Each answer adds 1 point to the corresponding runner type
- At the end, calculate percentage for each type (points / 6 questions × 100)
- Display all 4 types ranked by percentage, with image and tagline for each
- Highlight the top result as "Your primary runner type"

---

## Tech Stack
- Next.js (JavaScript)
- No external dependencies beyond Next.js defaults
- Images stored locally in `public/` folder
