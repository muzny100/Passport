# AI usage log

## Tools used

- **Claude Code (Anthropic):** the coding agent. It read the assignment brief, set up the tools,
  drafted the plan, wrote the code, tests and documents, ran the checks and searched Figma
  Community for designs when I asked.

## How I worked with it

I had the project divided into four steps. After each step I tested the app by hand on an Android
emulator, reported what was wrong or missing, and only then had it pushed to GitHub.

## What was my part

- **Planning decisions:** the step-by-step way of working, approving the plan before any code was
  written, choosing the dark mode bonus, and deciding which extra features to add.
- **Manual testing and finding bugs:** checking each step on the emulator and reporting problems.
- **Design direction:** asking for a Figma reference, choosing the designs, and specifying the
  screens: the photo welcome page, place photos fading into the country page with the flag beside
  the name, frosted-glass cards, and images on Currency and Profile.

## What I used AI for

- Working out my variant from my index number (Travel & Countries, Share & deep link)
- Planning the structure: feature folders, RTK Query for server data, slices for local state
- Writing the code and Jest tests
- Replacing the REST Countries API when it turned out to be shut down
- Drawing the logo, collecting the place photos and taking screenshots
- Writing the README, including the Key decisions section, and this log

## Cases where I corrected or changed the AI output, and why

- **Sign-up message.** After registering there was a long green message about DummyJSON, and I
  could not sign in with my new account. A normal user would not understand it, so it became a
  short notice with a **Try the demo account** button.
- **Password rule.** The first version did not require a symbol. I asked for one, and the rule and
  its test were added.
- **Flat design.** I found the app too plain and asked for a Figma-based redesign.
- **Logo.** I rejected the departing-plane logo and asked for a more modern one.
- **Photo caption.** I had the "Photo: Wikipedia" line removed from the country page, keeping only
  the place name as the link.

## What I checked myself

- Signed in with the demo account and browsed the screens on the emulator
- Tested favourites, sharing and the currency converter step by step
- Opened a `passport://` link while signed out and confirmed Japan opened after signing in
