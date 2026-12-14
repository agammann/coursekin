# Verification

## 1.0.2 checks

On Linux, all eight browser workspace unit tests passed. A focused check verified the saved syllabus example and exercised successful and timed-out reads with synthetic inputs. The Python suite passed 18 tests with one skip using the available pypdf 6.21.4. The release workflow checks the pinned dependencies.

## November 17 1.0.1 checks

The existing public Site 6 completed one actual Qwen 3 4B device answer using the original fictional syllabus. It correctly returned 40 percent for the final exam and exposed the matching source passage. A class backup and reload retained the class. Device mode remains experimental. Verify model answers against the material.

The exact-main local browser exposed stale reading text after a missing visitor key and after an unreadable material import. The added missing-key harness assertion failed on that baseline. After the focused catch-block changes, all 45 compiled browser checks passed in Chromium 158.0.8127.18. They cover no request without a key, preserved drafts and saved classes, ended reading status, cancellation, real TXT, Markdown, DOCX and PDF readers, source links, backup recovery and 320, 390 and 1440 pixel layouts. No page errors occurred. Hosted answers in this harness used synthetic responses.

An ordinary warm-tab replay also confirmed both corrected failures, the prior saved answer and materials, and a successful valid-file retry. The key-free Python app retained its earlier class and imported a new fictional DOCX/PDF class with pypdf 7.0.1. Its readable export contained the PDF page-one grading and exam-date passages with no conversation messages.

Python 3.12.14 checks passed 17 tests with two expected platform skips from 19 total. Fourteen Node contract tests, the production Worker build, full browser dependency audit with zero findings and allowlist packaging passed using Node 24.22.1 and npm 11.19.1. Launcher repair selected pypdf 7.0.1 and its installed wheel digest matched the official PyPI metadata. The upstream advisory concerns image decoding. Coursekin performs bounded PDF text extraction.

No real API key or paid provider request was used in this pass. The plugin's six source files and directory version 0.1.0 remain unchanged. Current portal installation and host attachment behavior were not retested. The October records below preserve their separate provider and host observations. Exact committed packaging, remote CI and release acceptance are separate gates.

## October 7 v1 source checks

The v1 review used original fictional biology files, with expectations fixed before each model request. The browser and Python app have separate interfaces, parsers and storage; their checks are recorded separately.

The compiled browser workflow imported real TXT, Markdown, DOCX and searchable PDF files. Source snippets, rejected references, answer cancellation, absent passages, invalid backups, restore into a new class, deletion and reload were checked through the actual interface. An aborted IndexedDB transaction exposed an unsaved answer in a later export; saves now commit in-memory state only after storage succeeds. Storage failures also produce a useful error. The browser regression uses synthetic hosted responses for these failure cases and makes no paid request. Widths 1440, 390 and 320 had no horizontal overflow.

The pinned PDF.js and fflate document readers were checked separately from the development lockfile and updated to patched releases. Real PDF and DOCX imports passed again. Unreadable PDFs close their worker and preserve saved materials; the next valid import succeeds.

Real GPT-5.4 and GPT-5.4 mini browser responses each gave the correct 40-percent exam weight, `14 + 32 + 32 = 78` percent grade, missing late-work policy, conflicting June 11/June 18 dates and textbook explanation with known source IDs. These were first responses, not selected from retries. A representation check initially rejected mini's equivalent `78.0%`; the captured response was reviewed without another request.

The Python app imported DOCX/PDF setup files and added TXT/Markdown materials. Its prior GPT-4.1 mini default calculated the grade but omitted the required clickable citations. The local provider now defaults to GPT-5.4 and uses structured output to validate known source numbers. Its changed provider passed the same course facts in one real request, with five retrieved source passages. Opening a citation, export, reload and layouts at all three widths passed. Copying the complete data folder while the server was stopped restored the class and conversation in a separate data directory; its recovered class could be opened, exported and deleted without another provider request.

A real Chrome 155.0.8059.12 WebGPU run on an AMD RDNA3 adapter downloaded and initialized Qwen 3 4B. Actual download cancellation, generation cancellation and cached reload passed with no POST request or paid fallback. Its first completed multi-part answer gave the weight and biology facts but treated grading weights as score contributions, omitted the 78-percent total, listed both exam dates without clearly identifying the conflict, and omitted the schedule's citation. Device answers remain experimental; use specific questions, inspect sources and check calculations. This run does not establish reliable tutoring across questions or hardware.

The Windows Python 3.12 suite ran 17 tests: 15 passed, while the macOS memory-monitor test and symlink-privilege test were skipped on this machine. Fourteen browser contract/retrieval tests passed. Frozen browser installation, build and dependency audit passed with no reported advisories. The source plugin's manifests, paths and unchanged tutoring guidance were reviewed independently. The directory-plugin and host attachment checks below remain dated historical observations; source-bundle checks do not refresh portal installation or host retention claims.

Exact ZIP packaging, fresh release-consumer checks and the final source workflow are recorded with the release. Model observations are bounded examples, not an accuracy benchmark. Scanned OCR, every resource limit, all browser/hardware combinations and interactive macOS/Linux launcher use remain outside this review. Coursekin provides no native WebMCP tool interface.

Initial checks ran on Windows with Python 3.12 and the Codex in app browser on September 15, 2026. The follow-up below records live checks on September 19. Historical checks are preserved rather than presented as newly rerun evidence.

## October 2 local app startup repair

The current source had served the browser edition's HTML through the Python server, which did not serve its `app.mjs` entry point. A live local HTTP check reproduced `/` returning 200 while `/app.mjs` returned 404. The released local interface is now kept in `local-web/`, separate from the browser edition in `web/`.

Two new HTTP regressions check the local entry point and all linked assets, both from the source tree and from a built source ZIP. Both failed before the fix and passed afterward. The Windows Python 3.12.14 suite ran 15 tests: 13 passed; the macOS-only memory-monitor test and the symlink test were skipped on this machine. The restored local JavaScript also passed its syntax check. An archive regression verifies that browser modules and manifests are included while nested dependencies, build output, worker state and private environment files are excluded.

A fresh candidate source ZIP was extracted and started with a private test data directory and no provider credentials. In the rendered local app, a fictional two-page PDF textbook and DOCX syllabus imported into a new class, a TXT supplement was added, and export preserved the textbook's page-2 passage, syllabus facts and supplement text. Reload restored the class, and deleting it returned to the empty setup screen. Desktop (1440 × 1000) and narrow (390 × 844) views were inspected, with no horizontal overflow at the narrow size and no browser warnings, errors or failed requests.

This initial repair pass used installed Chrome and tested the Python entry point, imports, storage and packaging. A subsequent run made three real requests using the local app's unchanged default, `gpt-4.1-mini`: combined syllabus/textbook facts (40 percent and thylakoid membranes), a weighted grade (78 percent, with correct arithmetic), and an absent late-work policy (explicitly unknown). All returned HTTP 200. Four opened source dialogs matched the exported source text and locations; reload restored all three exchanges, and export contained no key. No browser warnings or errors were observed. This did not exercise a clean-machine dependency installation or repeat interactive macOS/Linux launcher testing.

## October 2 browser and hosted answers

The browser edition now offers an explicit choice between on-device inference and OpenAI using the visitor's own API key. Real model checks used fictional course materials and predeclared expected answers. They are development examples, not a general accuracy benchmark.

- **Browser model quality:** Qwen 3 1.7B answered two simple fact/absence questions correctly, but returned 240 percent for a weighted-grade question whose answer was 78 percent. It was removed from the choices. Qwen 3 4B answered all three correctly and remains labeled experimental. A further current-code run returned 78 percent, then correctly returned 73 percent after cancellation and immediate retry. Cancellation preserved the conversation and draft and released the worker; retry reloaded the cached model. These results do not establish reliability on other questions or devices.
- **Hosted quality:** Six real GPT-5.4 answers correctly handled the final-exam weight, weighted grade, missing late-work policy, pH, Chinese photosynthesis material and ATP/NADPH support for the Calvin cycle. The passages and explanations were reviewed, not only their source identifiers. Every saved quotation matched an extracted source page. GPT-5.4 mini is available but was not evaluated in this pass.
- **Actual workflows:** PDF and DOCX extraction, new drafts during generation, re-enabled Remove controls, cancellation and immediate retry, invalid-key HTTP 401 without a false conversation entry, backup restoration and key clearing all passed. The credential was absent from WebStorage, IndexedDB and exported backups. The hosted run made eight submissions: six completed answers, one canceled request and one deliberately invalid key. No page errors occurred; the invalid-key request produced the expected console HTTP error.
- **Retrieval:** A follow-up found that substring matching let `pH` match `photosynthesis`. Whole Unicode words and inverse-frequency weighting now rank the chemistry note first even after eight distracting photosynthesis files. This regression was checked with actual browser uploads without a provider request. Original quotations, Chinese, Greek and full-width text were preserved.
- **Layout and delivery:** Desktop width 1440 and mobile widths 390 and 320 had no horizontal overflow. The built Worker served the intended browser modules and returned 404 for tested server source, build/configuration, environment and dependency paths.

Automated browser tests cover backup validation and retrieval, bounded provider requests, same-origin access, unknown source identifiers, credential exclusion, safe provider errors, rejected redirects and cancellation of a stalled request upload. Their provider responses are synthetic; they verify handling, not model quality. Source markers use `[source:1]` so ordinary mathematical brackets such as `[0, 1]` are not mistaken for citations.

A further device run exposed an output-format failure: Qwen 4B calculated the correct grade, then generated thousands of spaces before completing its JSON and reached the existing token limit. The device prompt now explicitly requests one compact object containing both required fields; internal retrieval scores are also excluded from the model input. With the same model, sampling and token limit, the controlled 78-percent question and the 73-percent cancellation/retry question both completed correctly in 94 output tokens each. This fixes the observed format failure without treating a passing example as general model reliability.

The published hosted edition also completed a real GPT-5.4 check combining the 78-percent calculation with a closed interval `[0, 1]`. Both source references matched the uploaded materials. Key clearing, backup exclusion and layouts at widths 1440, 390 and 320 passed on the published site. A separate fixture check verified that bold emphasis renders safely while HTML remains literal text and exported answer text is preserved.

Scanned PDF OCR, very large materials near every resource limit, all hardware/browser combinations, broad accessibility coverage and adversarial tutoring quality remain outside this pass. Citation checks cannot prove that a claim is supported or that a calculation is correct. Earlier plugin checks below remain historical.

## September 19 real usage checks

Downloaded the public v0.1.0 source ZIP into a fresh directory and created a new Python virtual environment. In the actual browser UI, imported the fictional PDF textbook and DOCX syllabus, asked a live OpenAI question spanning both sources, opened the matching syllabus citation and reloaded the saved conversation. The answer correctly identified 40 percent and thylakoid membranes. No local app console warnings or errors were observed. Desktop and a narrow mobile viewport rendered without horizontal overflow.

A separate live HTTP flow imported an original 100 page fictional PDF and syllabus. Retrieval found the invented Lumenfern pigment fact on PDF page 87 and combined it with the correct 65 percent exam weight from that class's syllabus. A missing policy question correctly identified absent information. Export contained the four saved messages and extracted passages, with no API key fields. A malformed PDF was rejected without creating a partial class. Deleting that disposable test class removed it.

The published plugin was installed from its public listing and used in a fresh ChatGPT Work conversation with the two fictional attachments. It read both, answered correctly with source locations, identified the absent late work policy, and paused after one practice question. This closes the previously pending basic fresh host tutoring check; it does not prove every proposed adversarial case or every host configuration.

Found and fixed a launcher recovery defect: a partial `.venv` caused later launches to skip dependency installation. The shared bootstrap now checks the environment and repairs missing pinned dependencies, including a missing pip installation. A newly extracted candidate archive with an intentionally incomplete environment repaired itself and the actual Windows launcher served the app successfully. Failed key enrollment now stops launch. Two regression tests cover retry behavior and rejected enrollment, and CI also exercises clean bootstrap preparation on each operating system.

These are author-run acceptance checks using fictional materials and real provider calls, not feedback from recruited students. Interactive macOS/Linux launches, very large textbooks near the resource limits, scanned PDF OCR, and broad accessibility coverage remain outside this pass.

## Completed

Eight common automated tests pass. They cover text locations and chunk bounds, PDF text and blank PDF handling, DOCX parsing and entity rejection, removal of credentials from the parser environment, HTTP Host/Origin/session boundaries, private path rejection, import atomicity, class isolation, provider failure without false history, citation number validation, export and deletion. A ninth test runs on macOS and verifies that the parent memory monitor kills an oversized reader and enforces the time limit.

[GitHub Actions run 35057979130](https://github.com/agammann/coursekin/actions/runs/35057979130) passed on Windows, Ubuntu and macOS for commit `b438178f0133c2116bf0435c13209b13619f71dd`, including tests, package creation and archive upload. The first run exposed a macOS RLIMIT_AS incompatibility; the corrected implementation uses a parent memory monitor on macOS. See SECURITY.md for its sampling limitations.

A fresh extraction of the source release archive also passes all eight tests without a key or class database. The frontend passes `node --check web/app.js`. The OpenAI plugin validator passes for `plugins/coursekin`, and the skill frontmatter validator passes. The portable manifest and legacy compatibility overlay identify the same package.

A real browser session imported a fictional PDF textbook and DOCX syllabus into Biology 101. A real OpenAI Responses API request answered a question using both sources: the final exam is 40 percent, and light dependent reactions happen in thylakoid membranes. The answer included working source references to the PDF page and syllabus paragraphs. Opening a source showed the actual extracted passage. Reloading restored the class and saved exchange. Pasted supplemental text was also imported through the materials panel after the final server restart. No browser errors or warnings were captured during this flow.

No API key values were displayed or placed in user facing outputs. The configured key stays in the server environment or private, Git ignored `.env.local`. The parser process does not inherit it. The release script checks both archive content and source candidates for key patterns and the configured key value without printing the value.

## Visual comparison

The generated design concept and actual browser screenshots were inspected with the local image viewer. The native comparison used 1505 by 1045 pixels. The mobile check used 390 by 844 pixels and confirmed that document width equals viewport width. The ordinary desktop browser viewport was also inspected.

| Comparison point | Evidence and result |
| :--- | :--- |
| Main layout | Same class rail, open canvas, centered form width and two upload areas |
| Typography | Bold sans headline with an italic serif accent; oversized first revision reduced to align with the concept |
| Copy | Headline, supporting line, field names, file guidance, paste actions, privacy note and primary CTA match the concept |
| Palette | Warm paper, dark text, pale lime textbook panel, pale lavender syllabus panel and cobalt primary button |
| Controls and icons | Outlined book and document icons, clear labels, consistent rounded controls and keyboard focus |
| Spacing | Form and upload area positions were adjusted to match the concept and fit its native viewport |
| Mobile | Compact navigation, two usable upload areas, readable privacy copy and no horizontal overflow |
| Interaction | Real file chooser/import, editable class name, real model question, citation modal and restored history |

The implementation was checked for faithful layout, hierarchy and interaction against the concept. Intentional implementation differences are native font rasterization, flat solid fills instead of incidental generated image texture, and responsive type scaling. The UI is real HTML and CSS, not an image of a form. There are no material unresolved layout mismatches in the reviewed setup screen.

## Boundaries

The generated imagery is a design reference, not proof of runtime behavior. The screenshots named `coursekin-desktop.png`, `coursekin-mobile.png` and `coursekin-chat.png` show the actual app.

The plugin was initially installed through the publisher's local personal marketplace and appeared as `coursekin:course-assistant`. This is historical publisher setup, not an installation command for other users. The publisher completed the attestations and submitted the package; the portal accepted it after its skill scan. The [public directory listing](https://chatgpt.com/plugins/plugins_6aaa22656ccc8191902ee998a70c8a86) and September 19 fresh chat checks are recorded above; untested host acceptance cases remain listed in [plugin release](plugin-release.md).

The source is public at [agammann/coursekin](https://github.com/agammann/coursekin) under MIT. GitHub Actions validates all three operating systems. Interactive browser and launcher behavior was exercised on Windows; macOS and Linux interactive launches remain unverified.

The local app uses keyword retrieval. It does not implement OCR, offline inference, semantic vector retrieval, cloud accounts, class syncing or class export import. The security checks cover the stated local trust boundary and are not a claim of comprehensive vulnerability assessment.
