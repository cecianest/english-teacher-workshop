# Workshop deployment
Goal: Publish the approved workshop through GitHub and Vercel.
Rules: Preserve source app; publish dist only, no internal credentials.
Status: Release prepared; publishing in progress.

GitHub: https://github.com/cecianest/english-teacher-workshop
Vercel: Direct upload of dist; Git integration is not connected. Production publication in progress.

Revision: Removed sidebar durations, header chapter label, sidebar notes block and example lead. Renamed workshop caption. Added four direct AI tool links. Short production alias requested.

Completed: Production https://english-teacher-workshop.vercel.app (Vercel Drop). Short link https://is.gd/eng1127. Updated UI and four AI links verified by public HTTP. GitHub source current; automatic Git deployment not connected.

Fix: Vercel canonicalizes /activities/index.html to /activities, breaking relative CSS/JS URLs. Inlined activity CSS/data/runtime in the activity entry so all nine demos survive both URL shapes.

Word Sprint: Split the six Korean meanings from their English example sentences. Added labeled rows in the exercise and review, including the downloadable version.

Original examples: Added five original games at the bottom of the example gallery (three English, two Chinese). Verified byte-identical source copies, inline script syntax and absence of personal API keys or AI API requests. English originals use public style and font assets. Speech-enabled apps use browser speech synthesis.

Original examples: Added Elementary Chinese Mission 1 (Panda's First Greeting) as the sixth entry. Verified exact original bytes, valid inline JavaScript, and no external request URLs or API keys. Pronunciation uses browser speech synthesis.

Workshop flow: First requests now ask for an interactive preview without specifying a file format, across examples, free prompts, and textbook PDF follow-up. Added a separate copyable single-HTML export request for the end of practice and deploy setup.

Added three selectable objective examples per middle-school grade based on EBS content. Each fills an aligned activity and original English sample sentences. Replaced the untouched legacy Can I default while retaining manual drafts and gallery entry points.

Added an in-page HTML preview fallback to prompt practice. Supports full HTML and Markdown HTML code fences, re-running edits, and a copyable fallback request for multi-file projects. Runs in an opaque sandboxed iframe with a restricted resource policy. Browser-verified rendering, JavaScript button response, and non-HTML guidance.
