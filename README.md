# mockmama

Static mock JSON for UI prototypes, design-system demos, and fake APIs.

Use this repo when a storefront, dashboard, or sandbox needs realistic records without a backend. Data is fake, internally consistent, and safe to commit: cross-links (product ids, contact ids, job ids) resolve to records that exist.

## Datasets

Everything lives under `mock/`. This catalog lists domain packs, AI workspace packs, enterprise dashboard screens, and extra UI mocks committed in the repo.

| Folder | What it is |
| --- | --- |
| [`mock/ecommerce/`](mock/ecommerce/) | Shopper catalog, carts, orders, reviews, coupons |
| [`mock/admin/ecommerce/`](mock/admin/ecommerce/) | Small admin-shaped catalog, users, and reviews |
| [`mock/auth/`](mock/auth/) | Users, sessions, MFA, roles, OAuth, invitations |
| [`mock/blog/`](mock/blog/) | Articles, authors, comments, tags, newsletters |
| [`mock/crm/`](mock/crm/) | Leads, contacts, companies, deals, tickets |
| [`mock/events/`](mock/events/) | Events, venues, sessions, tickets, waitlist |
| [`mock/finance/`](mock/finance/) | Accounts, bills, budgets, cards, transfers |
| [`mock/jobs/`](mock/jobs/) | Jobs, candidates, applications, interviews |
| [`mock/fitness/`](mock/fitness/) | Gyms, members, classes, workouts, memberships, check-ins |
| [`mock/food-delivery/`](mock/food-delivery/) | Restaurants, menus, carts, orders, couriers, promos |
| [`mock/weather/`](mock/weather/) | Locations, current conditions, forecasts, alerts, air quality |
| [`mock/travel/`](mock/travel/) | Destinations, hotels, flights, bookings, activities, itineraries |
| [`mock/tasks/`](mock/tasks/) | Workspaces, projects, tasks, sprints, boards, comments |
| [`mock/music/`](mock/music/) | Artists, albums, tracks, playlists, podcasts, playback, charts |
| [`mock/movies/`](mock/movies/) | Films, cinemas, showtimes, tickets, cast, watchlist, streaming |
| [`mock/logistics/`](mock/logistics/) | Warehouses, shipments, carriers, tracking, inventory, fulfillment |
| [`mock/library/`](mock/library/) | Books, members, loans, holds, branches, programs, digital items |
| [`mock/learning/`](mock/learning/) | Courses, lessons, enrollments, quizzes, paths, cohorts, certificates |
| [`mock/ai-calendar-assistant/`](mock/ai-calendar-assistant/) | Calendars, focus blocks, conflicts, holds, scheduling links |
| [`mock/ai-chat-workspace/`](mock/ai-chat-workspace/) | Channels, threads, mentions, reactions, moderation |
| [`mock/ai-code-review-console/`](mock/ai-code-review-console/) | Pull requests, findings, policies, suggestions, review queue |
| [`mock/ai-contract-review-workspace/`](mock/ai-contract-review-workspace/) | Contract review agents, risks, playbook versions, SLAs, webhooks, redlines, queue (manifest 1.2.0) |
| [`mock/ai-course-creator/`](mock/ai-course-creator/) | Course design agents, cohorts, certificates, LMS exports, publish schedule, rubrics, queue |
| [`mock/ai-customer-support-console/`](mock/ai-customer-support-console/) | Tickets, KB gaps, saved replies, agent performance, customer timelines, incidents |
| [`mock/ai-data-analysis-workbench/`](mock/ai-data-analysis-workbench/) | Datasets, lineage, query favorites, warehouse costs, notebooks, alert subscriptions |
| [`mock/ai-dataset-labeling-platform/`](mock/ai-dataset-labeling-platform/) | Projects, import jobs, inter-rater reports, certifications, consensus, QA exports |
| [`mock/ai-document-assistant/`](mock/ai-document-assistant/) | Documents, versions, clauses, signatures, exports |
| [`mock/ai-email-assistant/`](mock/ai-email-assistant/) | Inbox, shared mailboxes, send audit, spam reports, templates, scheduling |
| [`mock/ai-evaluation-dashboard/`](mock/ai-evaluation-dashboard/) | Eval suites, benchmark trends, budgets, dataset snapshots, postmortems, promotion gates |
| [`mock/ai-image-generation-gallery/`](mock/ai-image-generation-gallery/) | Image generations, presets, collections, approvals, seed sweeps |
| [`mock/ai-interior-design-studio/`](mock/ai-interior-design-studio/) | Design projects, briefs, moodboards, layouts, shopping lists |
| [`mock/ai-interview-coach/`](mock/ai-interview-coach/) | Practice sessions, drills, STAR feedback, recordings, coaching queue |
| [`mock/ai-invoice-processing/`](mock/ai-invoice-processing/) | Invoice extraction, validation, vendors, exceptions, payment batches |
| [`mock/ai-knowledge-base/`](mock/ai-knowledge-base/) | Spaces, articles, sources, gaps, citations |
| [`mock/ai-language-tutor/`](mock/ai-language-tutor/) | Lessons, dialogues, vocabulary, pronunciation, review schedule |
| [`mock/ai-meal-planner/`](mock/ai-meal-planner/) | Weekly menus, macros, grocery lists, pantry, preferences |
| [`mock/ai-meeting-notes/`](mock/ai-meeting-notes/) | Meetings, live summaries, decisions, action items, calendar sync |
| [`mock/ai-model-comparison/`](mock/ai-model-comparison/) | Model benchmarks, latency, quality scores, comparison runs, leaderboard |
| [`mock/ai-photo-editing-studio/`](mock/ai-photo-editing-studio/) | NL edits, batch retouch, presets, masks, export profiles, approval queue |
| [`mock/ai-presentation-builder/`](mock/ai-presentation-builder/) | Decks, slide templates, brand kits, speaker notes, export jobs, pacing |
| [`mock/ai-prompt-playground/`](mock/ai-prompt-playground/) | Experiments, parameter grids, leaderboard, guardrails, share links, costs |
| [`mock/ai-quiz-generator/`](mock/ai-quiz-generator/) | Question banks, difficulty bands, integrity checks, LMS exports, proctor alerts |
| [`mock/ai-receipt-organizer/`](mock/ai-receipt-organizer/) | OCR receipts, categories, duplicates, tax summaries, reimbursements, sync |
| [`mock/ai-research-assistant/`](mock/ai-research-assistant/) | Research threads, sources, synthesis, citation graph, reading queue, gaps |
| [`mock/ai-resume-builder/`](mock/ai-resume-builder/) | Profiles, bullet scores, ATS fit, cover letters, portfolios, applications |
| [`mock/ai-seo-content-optimizer/`](mock/ai-seo-content-optimizer/) | On-page audits, SERP snapshots, intent clusters, redirects, competitor gaps |
| [`mock/ai-social-content-planner/`](mock/ai-social-content-planner/) | Calendars, campaigns, captions, hashtags, approvals, trend signals |
| [`mock/ai-spreadsheet-assistant/`](mock/ai-spreadsheet-assistant/) | Workbook plans, formulas, pivots, macros, validation rules, cell comments |
| [`mock/ai-study-companion/`](mock/ai-study-companion/) | Study blocks, flashcards, spaced repetition, streaks, weak spots, exam prep |
| [`mock/ai-transcription-workspace/`](mock/ai-transcription-workspace/) | Recordings, diarization, chapters, captions, glossary, translation exports |
| [`mock/ai-travel-planner/`](mock/ai-travel-planner/) | Trips, loyalty, transport passes, insurance, documents, visa, weather (manifest 1.2.0) |
| [`mock/ai-video-creation-studio/`](mock/ai-video-creation-studio/) | Scripts, storyboards, renders, B-roll, captions, thumbnails, publish destinations |
| [`mock/ai-voiceover-studio/`](mock/ai-voiceover-studio/) | Session briefs, takes, voices, dubbing, loudness QC, client review, delivery formats |
| [`mock/ai-workflow-automation/`](mock/ai-workflow-automation/) | Step graphs, webhooks, connectors, crons, approvals, secrets, audit trails |
| [`mock/ai-writing-studio/`](mock/ai-writing-studio/) | Outlines, rewrites, manuscripts, plagiarism scans, beta readers, publishing exports |
| [`mock/enterprise-bi-dashboard/`](mock/enterprise-bi-dashboard/) | Analytics workspace screens (KPIs, reports, lineage) |
| [`mock/enterprise-billing-dashboard/`](mock/enterprise-billing-dashboard/) | Invoices, subscriptions, payments, collections |
| [`mock/enterprise-banking-operations/`](mock/enterprise-banking-operations/) | Clearing, payments, screening, liquidity |
| [`mock/enterprise-claims-copilot/`](mock/enterprise-claims-copilot/) | Performance copilot (scorecards, alerts) plus hospitality ops vista |
| [`mock/platform/`](mock/platform/) | Shared demo tenancy: feature flags, usage quotas, integration health |
| [`mock/cross-links.json`](mock/cross-links.json) | Resolved edges between datasets (orders, tickets, courses, receipts) |
| [`mock/enterprise-clinic-admin/`](mock/enterprise-clinic-admin/) | Appointments, providers, visits, orders |
| [`mock/enterprise-compliance-dashboard/`](mock/enterprise-compliance-dashboard/) | Policies, controls, evidence, readiness |
| [`mock/enterprise-construction-dashboard/`](mock/enterprise-construction-dashboard/) | Sites, RFIs, spend, schedules |
| `mock/enterprise-content-operations /` | Editorial calendar, locales, ship trend (folder name has a trailing space) |
| [`mock/enterprise-crm-dashboard/`](mock/enterprise-crm-dashboard/) | Leads, deals, pipeline reports |
| [`mock/enterprise-customer-success/`](mock/enterprise-customer-success/) | Health, onboarding, renewals |
| [`mock/enterprise-dashboard/`](mock/enterprise-dashboard/) | Facilities, power, alerts, servers |
| [`mock/enterprise-data-governance/`](mock/enterprise-data-governance/) | Catalog, quality rules, policies |
| [`mock/enterprise-developer-platform/`](mock/enterprise-developer-platform/) | Services, environments, deployments |
| [`mock/enterprise-ecommerce/`](mock/enterprise-ecommerce/) | Admin catalog, orders, channel mix |
| [`mock/enterprise-education-admin/`](mock/enterprise-education-admin/) | Campus events, outcomes, settings |
| [`mock/enterprise-energy-operations/`](mock/enterprise-energy-operations/) | Production, maintenance, activity |
| [`mock/enterprise-event-management/`](mock/enterprise-event-management/) | Speakers, sponsors, registrations |
| [`mock/enterprise-fleet-management/`](mock/enterprise-fleet-management/) | Vehicles, fuel, maintenance |
| [`mock/enterprise-helpdesk-portal/`](mock/enterprise-helpdesk-portal/) | Tickets, queue ribbon, filters |
| [`mock/enterprise-hospitality-management/`](mock/enterprise-hospitality-management/) | Occupancy, reservations, service |
| [`mock/enterprise-hrms-portal/`](mock/enterprise-hrms-portal/) | People, leave, learning roster |
| [`mock/enterprise-insurance-claims/`](mock/enterprise-insurance-claims/) | Claims, adjusters, fraud flags, settlements |
| [`mock/enterprise-inventory-dashboard/`](mock/enterprise-inventory-dashboard/) | Stock, alerts, purchase orders |
| [`mock/enterprise-it-operations/`](mock/enterprise-it-operations/) | Assets, incidents, on-call |
| [`mock/enterprise-jobboard/`](mock/enterprise-jobboard/) | Public job listings |
| [`mock/enterprise-jobportal-dashboard/`](mock/enterprise-jobportal-dashboard/) | Candidates, employers, apply series |
| [`mock/enterprise-kpi-dashboard/`](mock/enterprise-kpi-dashboard/) | Executive KPIs, ticker, benchmarks |
| [`mock/enterprise-logistics-control-tower/`](mock/enterprise-logistics-control-tower/) | Shipments, alerts, benchmarks |
| [`mock/enterprise-manufacturing-dashboard/`](mock/enterprise-manufacturing-dashboard/) | Incidents, ticker, production KPIs |
| [`mock/enterprise-marketing-operations/`](mock/enterprise-marketing-operations/) | Audiences, campaigns, performance |
| [`mock/enterprise-procurement-portal/`](mock/enterprise-procurement-portal/) | Requests, spend by category |
| [`mock/enterprise-project-dashboard/`](mock/enterprise-project-dashboard/) | Projects, tasks, capacity |
| [`mock/enterprise-public-sector-portal/`](mock/enterprise-public-sector-portal/) | Civic requests, alerts |
| [`mock/enterprise-real-estate-portal/`](mock/enterprise-real-estate-portal/) | Properties, leases, occupancy |
| [`mock/enterprise-revenue-cycle-dashboard/`](mock/enterprise-revenue-cycle-dashboard/) | Accounts, payments, billing ops |
| [`mock/enterprise-saas-admin/`](mock/enterprise-saas-admin/) | Orgs, seats, settings |
| [`mock/enterprise-security-operations/`](mock/enterprise-security-operations/) | Alerts, investigations, response |
| [`mock/enterprise-subscription-management/`](mock/enterprise-subscription-management/) | Plans, entitlements, revenue |
| [`mock/enterprise-travel-operations/`](mock/enterprise-travel-operations/) | Trips, expenses, policies |
| [`mock/enterprise-vendor-management/`](mock/enterprise-vendor-management/) | Vendors, contracts, risk |
| [`mock/github-contribution-tracker/`](mock/github-contribution-tracker/) | Repositories, issues, evidence |
| [`mock/online-jewellery-dashboard/`](mock/online-jewellery-dashboard/) | Catalog, orders, customers |
| [`mock/real-estate/`](mock/real-estate/) | Properties, agents, offers, offices |
| [`mock/social-media/`](mock/social-media/) | Users, posts, comments, stories |
| [`mock/wealthtrack-dashboard/`](mock/wealthtrack-dashboard/) | Holdings, goals, watchlist, net worth |

Most domain files are a single keyed array, for example `{ "products": [ ... ] }`, so they work with `fetch()`, [json-server](https://github.com/typicode/json-server), or a local mock layer. Enterprise dashboard folders are screen-shaped objects (tables, KPIs, navigation) rather than one array per file.

## How to use

Fetch a file as-is:

```js
const res = await fetch("/mock/ecommerce/products.json");
const { products } = await res.json();
```

Or point json-server at one file:

```sh
npx json-server mock/ecommerce/products.json --port 3001
```

### HTTP API (NestJS)

Run the built-in mock API to address **every dataset folder** under `mock/` with standard HTTP verbs:

```sh
npm run api:install   # once
npm run api:dev       # http://localhost:3000
```

```http
GET  /api/v1                                              # all datasets
GET  /api/v1/cross-links                                  # dataset graph edges
GET  /api/v1/{dataset}/{resource}?limit=50&offset=0       # optional pagination
GET  /api/v1/ai-course-creator                            # resources in dataset
GET  /api/v1/ai-course-creator/activity                   # collection or document
GET  /api/v1/ai-course-creator/activity/act_001         # single record
POST /api/v1/ai-course-creator/activity                   # in-memory create
PUT  /api/v1/ai-course-creator/activity/act_001           # in-memory replace
PATCH /api/v1/ai-course-creator/activity/act_001          # in-memory merge
DELETE /api/v1/ai-course-creator/activity/act_001         # in-memory delete
```

Nested paths work (for example `/api/v1/admin/ecommerce/products`). See [`server/README.md`](server/README.md) and [CONTRIBUTING.md](CONTRIBUTING.md) for behavior, validation, and pre-push checks.

Before you push, run `npm run validate` from the repo root.

Demo passwords in auth and ecommerce users are `demo123` (customers) and `admin123` (admin). Emails use `@example.com`. Product and avatar images are [picsum.photos](https://picsum.photos) seeds, not real merchandise photos.

## E-commerce

`mock/ecommerce/` is a full shopper portal snapshot.

| File | What it holds |
| --- | --- |
| `categories.json` | Nested categories (electronics, fashion, home, sports, beauty, books) |
| `products.json` | Catalog with variants, prices, stock, ratings, and image URLs |
| `brands.json` / `sellers.json` | Brand and marketplace seller records |
| `users.json` | Sample customers plus an admin account |
| `addresses.json` / `payment-methods.json` | Saved shipping and card-on-file data (last4 only) |
| `watchlist.json` | Saved items with price-drop and back-in-stock flags |
| `cart.json` | Active carts with line items and totals |
| `orders.json` | Delivered, shipped, processing, out-for-delivery, cancelled |
| `reviews.json` | Product reviews, including verified purchases |
| `coupons.json` | Promo codes, including an expired code for error states |
| `banners.json` | Homepage and category placements |
| `shipping-methods.json` | Standard, express, overnight, and freight |
| `notifications.json` | Order, promo, and price-drop alerts |

## Other domains

- **Auth** — login examples, sessions, devices, MFA, roles, permissions, API keys, password resets, and error payloads.
- **Blog** — published and draft articles, authors, comments, reactions, series, CMS pages, media, and subscribers.
- **CRM** — pipelines, leads, contacts, companies, deals, quotes, tasks, campaigns, and support tickets.
- **Events** — conferences and meetups, organizers, speakers, rooms, ticket types, attendees, discounts, and waitlist.
- **Finance** — bank accounts, cards, bills, budgets, recurring payments, merchants, investments, and transfers.
- **Jobs** — companies, departments, listings, candidates, applications, interviews, offers, and saved jobs.
- **Fitness** — gyms, trainers, members, plans, classes, bookings, workouts, sessions, check-ins, and waitlist.
- **Food delivery** — restaurants, menu items, customers, addresses, carts, orders, couriers, promos, and reviews.
- **Weather** — locations, current and hourly forecasts, alerts, air quality, saved places, and radar metadata.
- **Travel** — destinations, hotels, room types, flights, bookings, activities, wishlists, and trip itineraries.
- **Tasks** — workspaces, projects, kanban columns, sprints, assignments, comments, and activity feed.
- **Music** — artists, albums, tracks, playlists, podcasts, lyrics, radio, devices, playback, likes, and charts.
- **Movies** — films, cast, cinemas, showtimes, tickets, trailers, collections, watchlist, and streaming progress.
- **Logistics** — warehouses, carriers, shipments, packages, tracking events, pick tasks, inventory, and exceptions.
- **Library** — catalog, copies, members, loans, holds, fines, branch programs, and digital lending.
- **Learning** — courses, lessons, students, enrollments, quizzes, assignments, paths, cohorts, and badges.
- **AI calendar assistant** — calendars, focus time, conflicts, holds, and scheduling links.
- **AI chat workspace** — channels, threads, mentions, reactions, and moderation.
- **AI code review** — pull requests, findings, policies, suggestions, and the review queue.
- **AI contract review** — contracts, clauses, agents, rubrics, obligations, playbook diffs, redlines, queue, and MSA alerts.
- **AI course creator** — courses, outcomes, modules, syllabi, lessons, assessments, rubrics, source materials, and review queue.
- **AI customer support** — tickets, customers, KB articles, macros, sentiment coaching, SLA, escalations, incidents, and inbox views.
- **AI data analysis** — datasets, schema catalogs, queries, chart recommendations, insights, notebooks, runs, quality alerts, and exports.
- **AI dataset labeling** — projects, guidelines, items, annotations, AI suggestions, consensus, QA, waves, and export manifests.
- **AI document assistant** — versions, comments, clauses, signatures, and exports.
- **AI email assistant** — threads, inbox triage, tone drafts, summaries, templates, follow-ups, quarantine, and scheduled sends.
- **AI evaluation** — golden sets, eval runs, regression alerts, scorecards, raters, promotion gates, and scheduled jobs.
- **AI image gallery** — generations, style presets, collections, approvals, and seed sweeps.
- **AI interior design** — client projects, briefs, moodboards, layouts, and shopping lists.
- **AI interview coach** — behavioral and technical drills, STAR feedback, and session recaps.
- **AI invoice processing** — OCR extraction, vendor match, validation, and AP routing.
- **AI knowledge base** — spaces, articles, sources, gaps, and citations.
- **AI language tutor** — CEFR lessons, dialogues, corrections, and spaced review.
- **AI meal planner** — macro plans, weekly menus, grocery lists, and leftovers.
- **AI meeting notes** — transcripts, decisions, action items, and calendar sync.
- **AI model comparison** — side-by-side benchmarks, latency, and promotion gates.
- **AI photo editing** — natural-language layers, batch retouch, before/after review, and export profiles.
- **AI presentation builder** — narrative outlines, brand kits, speaker notes, and deck exports.
- **AI prompt playground** — A/B experiments, parameter sweeps, versioned prompts, and shareable links.
- **AI quiz generator** — banks, difficulty tuning, answer keys, integrity checks, and LMS export.
- **AI receipt organizer** — OCR intake, categorization, duplicate detection, and reimbursement routing.
- **AI research assistant** — literature briefs, source synthesis, citation graphs, and reading queues.
- **AI resume builder** — ATS scoring, keyword gaps, cover letters, and application tracking.
- **AI SEO content optimizer** — on-page audits, SERP tracking, intent clusters, and redirect maps.
- **AI social content planner** — calendars, caption variants, hashtag sets, and approval workflows.
- **AI spreadsheet assistant** — cleanup plans, formula drafts, pivot hints, and workbook versions.
- **AI study companion** — mastery roadmaps, flashcards, spaced repetition, and tutor sessions.
- **AI transcription workspace** — diarization, chapters, cleanup passes, captions, and quality flags.
- **AI travel planner** — multi-city itineraries, loyalty, insurance, documents, budgets, and travel alerts.
- **AI video creation** — script beats, storyboards, render jobs, captions, and multi-platform publish.
- **AI voiceover studio** — timing marks, takes, voice catalog, dubbing, and loudness-compliant delivery.
- **AI workflow automation** — visual graphs, human gates, webhooks, schedules, and promotion paths.
- **AI writing studio** — long-form outlines, tone presets, manuscript workflow, and export targets.
- **Enterprise BI** — overview, reports, explorer, lineage, quality, forecasts, and ask/query screens.
- **Enterprise billing** — invoices, subscriptions, payments, collections, and ledger KPIs.
- **Enterprise banking** — accounts, clearing, payments, screening, exceptions, and liquidity.
- **Enterprise claims copilot** — workspace scorecards, KPIs, alerts, inbox, and a Vista property-ops layer (booking, occupancy, housekeeping, reservations).
- **Enterprise dashboards** — clinic, compliance, construction, content ops, CRM, customer success, facilities, data governance, developer platform, ecommerce admin, education, energy, events, fleet, helpdesk, hospitality, HRMS, insurance, inventory, IT ops, job board, KPI, logistics, manufacturing, marketing, procurement, projects, public sector, real estate, revenue cycle, SaaS admin, security, subscriptions, travel, and vendor management.
- **Other UI mocks** — GitHub contribution tracker, jewellery dashboard, real-estate listings, social media, and wealth tracking.

Keep existing `id` values when you edit. If a cart line has `productId: 12`, that product must still exist.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for dataset rules. Open an issue with the [Bug report](https://github.com/poluru-labs/mockmama/issues/new?template=bug_report.yml), [Feature request](https://github.com/poluru-labs/mockmama/issues/new?template=feature_request.yml), or [Custom](https://github.com/poluru-labs/mockmama/issues/new?template=custom.yml) template.

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md). To report a real secret or personal data leak, see [SECURITY.md](SECURITY.md) — do not open a public issue.

## License

MIT. See [LICENSE](LICENSE). Copyright (c) 2026 Poluru S.
