# PingFederate Academy — Rex Unified Study (PWA)

This is the GitHub Pages-ready **PingFederate-only** learning application. It preserves the prior browser storage key (`identity-lab-v1`), question bank, lesson engines, and Rex art.

## What changed

- One **Study** tab and **Settings** tab; Foundations, certification questions, technical studios, configuration console, incident investigations, and field labs live in a single gated curriculum.
- Seven sequential course stages: 12 foundation lessons, 16 new setup/deployment lessons, 8 studios, 6 simulated configuration missions, 8 incident cases, 222 guided certification questions, and 12 scenario labs.
- Full 70-question/90-minute mock exam unlocks only after the preceding stages are completed. Subsequent mock exams require a later daily review after the previous mock.
- First opening of a study day starts with up to five targeted recall questions when prior material exists. Failed questions take priority, followed by important previously studied content. The review must finish before other training resumes. Review is not freely selectable.
- Mock errors feed the next daily review and a weakest-topic report. Readiness evidence unlocks after the first full mock inside the same Study tab.
- Short motivational quotes, monthly calendar, larger floating Rex mascot, audible controls and an **optional** original synthesized background-music loop. Audio starts only after a user gesture, respecting browser rules.
- Progress is stored locally. Use **Settings → Export Progress** for backups. A PWA by itself does **not** sync progress between devices.

## Publish the update to the existing GitHub Pages site

Repo: https://github.com/AleMorales9011/pingfederate-academy

1. **Back up your progress** from the live website using Settings → Export Progress before making changes.
2. On GitHub, replace the repo-root **`index.html`** with the new file in this package.
3. Replace the repo-root **`service-worker.js`** as well. It bumps the offline cache version from `v1` to `v2` so Chrome caches the new course.
4. Keep `manifest.webmanifest` and the `icons/` directory at the repository root. They are included for completeness but do not need replacing if your uploaded Rex PNGs already work.
5. Commit to `main`, wait until GitHub Pages publishes the new commit, and open https://alemorales9011.github.io/pingfederate-academy/ online. Reload once, then test launching offline.

**Do not upload the ZIP as a single file**. Extract it first. The extra `unified_study.js`, `unified_study.css`, and JSON reference files are editable references; `index.html` already embeds the new code and does not fetch these files at runtime.

## Working with the app

- Select Study and tap **Continue**. The next unfinished stage is chosen automatically.
- Read the three WHAT / WHY / HOW cards in short lessons and complete the connected checks.
- The setup lessons are **decision simulations**, not live PingFederate installations. No server, username, password, or Ping administrator API is contacted.
- Correct/incorrect response sounds and tap sounds are controlled separately from music. Background music is a small original synthesizer loop, not a copyrighted recording.
- On the first daily opening with learned material, the app selects mistakes or older high-priority questions. On a brand-new account with nothing learned, it starts the course instead.
- The timed mock unlocks after all seven course stages. Its questions are independently authored, **not leaked or official Ping exam questions**.
- A second mock becomes available only after a daily review on a later date. A score is not a verified prediction of certification success.
- Export/Import remains the recommended backup method. Never clear browser site storage if you need your unsaved progress.

## Reference: PingFederate 13.0 documentation

- Requirements: https://docs.pingidentity.com/pingfederate/13.0/installing_and_uninstalling_pingfederate/pf_system_requirements.html
- Installation: https://docs.pingidentity.com/pingfederate/13.0/installing_and_uninstalling_pingfederate/pf_installing_pf.html
- Initial setup: https://docs.pingidentity.com/pingfederate/13.0/getting_started_with_pingfederate/pf_setting_up_pf.html
- Server properties: https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/pf_config_pf_propert.html
- SAML integration: https://docs.pingidentity.com/solution-guides/workforce_use_cases/htg_config_saml_app.html
- OAuth configuration: https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/pf_config_oauth_use_cases.html
- OIDC application: https://docs.pingidentity.com/solution-guides/customer_use_cases/htg_oidc_app_setup_pf.html
- Cluster replication: https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/pf_replicat_config.html

These links help learners verify current instructions. The app does not claim precise parity with the proprietary certification exam.

## Limitations

- No push reminders, account sign-in, native home-screen widget, or cloud sync in this release.
- Real PingFederate setup still requires licensed software, appropriate infrastructure and official guidance for the chosen version.
- The browser must be allowed to play audio. Sounds and background music cannot autoplay before user interaction.
- GitHub Pages serves static content; scheduled push reminders require a separate push infrastructure.
