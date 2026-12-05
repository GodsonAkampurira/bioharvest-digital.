# Bio Harvest Solutions Ltd — conversion-focused MVP

A responsive, static GitHub Pages website. No build step or server-side application is required.

## Enquiry form behaviour
The embedded form validates the visitor's name, role, contact and message, then prepares the enquiry in WhatsApp for **+256 708 159 642**. The visitor must review and press Send in WhatsApp. This avoids pretending a static GitHub Pages site has a backend form processor. If a server-side CRM/email workflow is added later, update the privacy notice and form handling accordingly.

## Analytics (Google Analytics 4)
In \`script.js\`, replace \`G-XXXXXXXXXX\` with the site's real GA4 Measurement ID. Until that is configured, no GA script is loaded. Events sent:
- \`cta_click\`: CTA location and button text
- \`scroll_depth\`: once per page view when the visitor reaches 40% scroll depth
- \`generate_lead\`: when a valid enquiry is continued to WhatsApp (not proof that the WhatsApp message was sent)

## Missing proof and facts to verify before publishing
The site deliberately uses visible placeholders rather than inventing company evidence. Replace with verified information or remove:
- \`[Add verified farmer, project or partner proof]\` — hero social proof line
- \`[Insert one independently verifiable proof point]\` — proof strip
- \`[X farmers supported]\` — farmer reach, with period and source
- \`[Y districts]\` — confirmed geographic coverage
- \`[Partner name / logo]\` — only with permission and a confirmed relationship
- \`[Short case study]\` — challenge, work completed and evidenced outcome
- Founder/team names, roles and approved introduction
- \`[Confirm districts or regions currently served]\` — FAQ
- \`[Add the company's approved partner-selection criteria]\` — FAQ

The focus areas are phrased as enquiry topics and not guarantees of current availability. Confirm current services, input availability, regions and capacity before making stronger claims.

## Contact details currently configured
- Bioharvest2026@gmail.com
- +256 708 159 642 (WhatsApp form destination and call link)
- Uganda

Confirm all contact details and the WhatsApp destination before launch.

## Deploy
GitHub Pages can serve the files directly from the repository's \`main\` branch and root folder. Changes pushed to the publishing branch are deployed by GitHub Pages automatically.
