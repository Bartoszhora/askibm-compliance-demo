// Builds the two demo pages from one template:
//   docs/index.html    – the draft, with planted compliance problems for AskIBM to find
//   docs/v2/index.html – the revised page, with every problem fixed
// Run: node build.js
const fs = require('fs');
const path = require('path');

const icons = fs.readFileSync(path.join(__dirname, 'icons.svg.txt'), 'utf8').trim();
const ic = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;

function page(fixed) {
  const root = fixed ? '../' : '';
  const pick = (draft, revised) => (fixed ? revised : draft);

  const features = [
    {
      icon: 'data-backup',
      title: 'Immutable snapshots',
      text: pick(
        'Unbreakable snapshots that no hacker can ever touch. Your data is 100% safe, forever.',
        'Snapshots are locked when they are written, so they can’t be changed or deleted until their retention period ends.'),
      link: pick('Click here', 'Read about immutable snapshots'),
    },
    {
      icon: 'security',
      title: 'Clean-copy checks',
      text: pick(
        'Detects 100% of ransomware before it spreads. HIPAA certified and compliant with every regulation worldwide.',
        'Each snapshot is scanned for signs of tampering before you restore it. Supports your compliance with requirements such as HIPAA and GDPR; you remain responsible for your own compliance.'),
      link: pick('Learn more', 'Read about clean-copy checks'),
    },
    {
      icon: 'time',
      title: 'Recovery testing',
      text: pick(
        'Recover everything in seconds. Zero downtime, zero data loss, guaranteed.',
        'Schedule test restores in an isolated environment, so you can prove your recovery plan works without touching production.'),
      link: pick('Learn more', 'Read about recovery testing'),
    },
    {
      icon: 'cloud',
      title: 'Hybrid cloud',
      text: pick(
        'Works with every cloud and every system ever made.',
        'Protects workloads on premises and on IBM Cloud, AWS and Microsoft Azure. Check the supported systems list for your environment.'),
      link: pick('Learn more', 'See supported systems'),
    },
  ];

  const stats = fixed
    ? [
        ['Up to 4x', 'faster test restores than the manual process they replaced', '1'],
        ['15 min', 'between clean snapshots in the default policy', ''],
        ['3', 'recovery tests a month, run without production downtime', '1'],
      ]
    : [
        ['10x', 'faster recovery than legacy tools', ''],
        ['100%', 'of ransomware attacks detected and stopped', ''],
        ['$2M', 'saved every year by the average client', ''],
      ];

  const table = fixed
    ? [
        ['Snapshot copies', 'Immutable by default', 'Often optional, set up by hand'],
        ['Clean-copy check', 'Automatic, before every restore', 'Usually manual'],
        ['Recovery testing', 'Scheduled and isolated from production', 'Often manual and disruptive'],
        ['Where it runs', 'On premises and in the cloud', 'Varies by product'],
      ]
    : [
        ['Recovery time', 'Seconds', 'Days or weeks'],
        ['Ransomware protection', 'Unbreakable', 'None'],
        ['Uptime', '100% guaranteed', 'Unreliable'],
        ['Price', 'Lowest on the market', 'Expensive'],
      ];

  const field = (id, label, type, extra = '') => fixed
    ? `<div class="cds--form-item cds--text-input-wrapper">
          <label for="${id}" class="cds--label">${label}</label>
          <div class="cds--text-input__field-outer-wrapper"><div class="cds--text-input__field-wrapper">
            <input id="${id}" name="${id}" type="${type}" class="cds--text-input" ${extra}>
          </div></div>
        </div>`
    : `<div class="cds--form-item cds--text-input-wrapper">
          <div class="cds--text-input__field-outer-wrapper"><div class="cds--text-input__field-wrapper">
            <input id="${id}" name="${id}" type="${type}" class="cds--text-input" placeholder="${label}">
          </div></div>
        </div>`;

  const formFields = fixed
    ? `${field('first-name', 'First name', 'text', 'autocomplete="given-name" required')}
        ${field('last-name', 'Last name', 'text', 'autocomplete="family-name" required')}
        <div class="span-2">${field('email', 'Business email', 'email', 'autocomplete="email" required')}</div>
        ${field('company', 'Company', 'text', 'autocomplete="organization" required')}
        <div class="cds--form-item">
          <div class="cds--select">
            <label for="country" class="cds--label">Country or region</label>
            <div class="cds--select-input__wrapper">
              <select id="country" name="country" class="cds--select-input" required>
                <option value="">Choose an option</option>
                <option>Australia</option><option>Canada</option><option>Germany</option>
                <option>India</option><option>Japan</option><option>United Kingdom</option><option>United States</option>
              </select>
              <svg class="cds--select__arrow" aria-hidden="true" focusable="false" width="16" height="16"><use href="#i-chevron-down"/></svg>
            </div>
          </div>
        </div>`
    : `${field('name', 'Full name', 'text')}
        ${field('email', 'Email', 'email')}
        ${field('phone', 'Mobile phone', 'tel')}
        ${field('dob', 'Date of birth', 'text')}
        <div class="span-2">${field('company', 'Company', 'text')}</div>`;

  const consent = fixed
    ? `<div class="cds--form-item cds--checkbox-wrapper span-2">
          <input id="consent" name="consent" type="checkbox" class="cds--checkbox">
          <label for="consent" class="cds--checkbox-label"><span class="cds--checkbox-label-text">IBM may use my contact details to keep me informed of products, services and offerings. I can withdraw my marketing consent at any time. (Optional)</span></label>
        </div>
        <p class="helper span-2">IBM will use the details above to set up your trial. To learn how IBM uses your data, read the <a class="cds--link cds--link--sm" href="#privacy">IBM Privacy Statement</a>.</p>`
    : `<div class="cds--form-item cds--checkbox-wrapper span-2">
          <input id="consent" name="consent" type="checkbox" class="cds--checkbox" checked>
          <label for="consent" class="cds--checkbox-label"><span class="cds--checkbox-label-text">Yes, send me marketing emails and share my details with selected partners.</span></label>
        </div>`;

  return `<!DOCTYPE html>
<html${fixed ? ' lang="en"' : ''}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${pick('Northstar - Best Backup Ever', 'IBM Northstar Resilience – backup and recovery')}</title>
  <meta name="description" content="${pick('The best backup on the market.', 'IBM Northstar Resilience protects copies of your critical data, checks they are clean, and helps you restore them quickly. A fictional product page for demonstrations.')}">
  <link rel="stylesheet" href="${root}assets/carbon.min.css">
  <link rel="stylesheet" href="${root}assets/site.css">${fixed ? '' : `
  <style>
    /* Campaign styles added by the agency */
    .stat .body-01 { color: #b4b4b4; }
    .promo-btn {
      display: inline-block; align-self: flex-start; padding: 18px 36px; border: 0; border-radius: 40px;
      background: linear-gradient(90deg, #ff7a00, #ff2d55); color: #fff;
      font: bold 18px/1 'Comic Sans MS', 'Trebuchet MS', sans-serif; text-decoration: none;
      box-shadow: 0 8px 20px rgba(255, 45, 85, .4);
    }
  </style>`}
</head>
<body class="cds--white">
  <svg xmlns="http://www.w3.org/2000/svg" class="sprite" aria-hidden="true" focusable="false">
    ${icons.split('\n').join('\n    ')}
  </svg>

  <header class="cds--header" aria-label="IBM Northstar Resilience">
    <a href="#main-content" class="cds--skip-to-content" tabindex="0">Skip to main content</a>
    <a class="cds--header__name" href="#top"><span class="cds--header__name--prefix">IBM</span>&nbsp;Northstar Resilience</a>
    <nav class="cds--header__nav" aria-label="Northstar Resilience">
      <ul class="cds--header__menu-bar">
        <li><a class="cds--header__menu-item" href="#features"><span class="cds--text-truncate--end">Features</span></a></li>
        <li><a class="cds--header__menu-item" href="#compare"><span class="cds--text-truncate--end">Compare</span></a></li>
        <li><a class="cds--header__menu-item" href="#roadmap"><span class="cds--text-truncate--end">Roadmap</span></a></li>
        <li><a class="cds--header__menu-item" href="#trial"><span class="cds--text-truncate--end">Free trial</span></a></li>
      </ul>
    </nav>
    <div class="cds--header__global">
      <button class="cds--header__action" type="button" aria-label="Search">${ic('search', 'icon icon--md')}</button>
      <button class="cds--header__action" type="button" aria-label="Your account">${ic('user-avatar', 'icon icon--md')}</button>
      <button class="cds--header__action" type="button" aria-label="All products">${ic('switcher', 'icon icon--md')}</button>
    </div>
  </header>

  <div class="page" id="top">
    <div class="demo-strip" role="note">
      ${ic('information-filled')}
      <span><strong>Demo page.</strong> Northstar Resilience is a fictional product, made to demonstrate compliance checks with AskIBM. ${pick('Status: draft for review.', 'Status: revised after review.')}</span>
    </div>

    <main id="main-content">
      <section class="hero" aria-labelledby="hero-title">
        <div class="cds--css-grid">
          <div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-10">
            <p class="eyebrow">IBM Northstar Resilience</p>
            <h1 class="display" id="hero-title">${pick('Never lose data again. Guaranteed.', 'Recover faster from ransomware and outages')}</h1>
            <p class="lead">${pick(
              'The most secure backup and recovery platform on the market. Recover from any ransomware attack in seconds, with 100% uptime.',
              'Northstar Resilience keeps locked copies of your critical data, checks they’re clean, and helps you restore them quickly when something goes wrong.')}</p>
            <div class="hero__actions">
              <a class="cds--btn cds--btn--primary" href="#trial">Start a free trial ${ic('arrow-right', 'cds--btn__icon')}</a>
              <a class="cds--btn cds--btn--tertiary" href="#features">${pick('Click here', 'See the features')}</a>
            </div>
          </div>
          <figure class="hero__media cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-16">
            <img src="${root}assets/hero-console.svg" width="1280" height="640"${fixed ? ' alt="The Northstar Resilience console, showing 1,248 protected systems, a passed recovery test, a clean snapshot 12 minutes old, and recovery times falling over nine weeks."' : ''}>
          </figure>
        </div>
      </section>

      <section class="section section--layer" id="features" aria-labelledby="features-title">
        <div class="cds--css-grid">
          <div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-16">
            <h2 class="heading-05" id="features-title">${pick('Why Northstar beats everyone', 'What Northstar Resilience does')}</h2>
          </div>
          ${features.map(f => `<div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-4 cds--lg:col-span-4 stack-md">
            <div class="cds--tile feature">
              ${ic(f.icon, 'icon icon--lg')}
              <h3 class="heading-02">${f.title}</h3>
              <p class="body-01">${f.text}</p>
              <a class="cds--link feature__link" href="#trial">${f.link}</a>
            </div>
          </div>`).join('\n          ')}
        </div>
      </section>

      <section class="section" aria-labelledby="results-title">
        <div class="cds--css-grid">
          <div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-16">
            <h2 class="heading-05" id="results-title">${pick('Proven results', 'Results from testing')}</h2>
          </div>
          ${stats.map(([v, t, fn]) => `<div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-5 stack-md">
            <div class="stat">
              <p class="stat__value">${v}${fn ? `<sup><a href="#fn-${fn}" aria-label="Footnote ${fn}">${fn}</a></sup>` : ''}</p>
              <p class="body-01">${t}</p>
            </div>
          </div>`).join('\n          ')}
        </div>
      </section>

      <section class="section section--layer" id="compare" aria-labelledby="compare-title">
        <div class="cds--css-grid">
          <div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-12">
            <h2 class="heading-05" id="compare-title">${pick('Northstar vs. the competition', 'How it compares with typical legacy backup')}</h2>
            <p class="body-02">${pick(
              'Other vendors simply can’t keep up.',
              'This describes typical features. Compare any product against your own requirements.')}</p>
            <div class="cds--data-table-container">
              <table class="cds--data-table cds--data-table--lg">
                <thead><tr>
                  <th scope="col"><div class="cds--table-header-label">Capability</div></th>
                  <th scope="col"><div class="cds--table-header-label">Northstar Resilience</div></th>
                  <th scope="col"><div class="cds--table-header-label">${pick('Competitors', 'Typical legacy backup')}</div></th>
                </tr></thead>
                <tbody>
                  ${table.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('\n                  ')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section class="section cds--g100" aria-label="What clients say">
        <div class="cds--css-grid">
          <figure class="quote cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-12">
            ${ic('quotes', 'icon icon--lg')}
            <blockquote class="quote__text">${pick(
              '“Northstar saved our bank after a ransomware attack last spring. Every bank should switch to it today.”',
              '“We now run a full test restore every month, without touching production.”')}</blockquote>
            <figcaption class="body-01 quote__cite">${pick(
              'Dana Whitfield, CIO, Harbor Federal Bank',
              'Head of infrastructure, a financial services firm. Illustrative quote.')}</figcaption>
          </figure>
        </div>
      </section>

      <section class="section" id="roadmap" aria-labelledby="roadmap-title">
        <div class="cds--css-grid">
          <div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-10">
            <h2 class="heading-05" id="roadmap-title">${pick('Coming soon', 'What we’re working on')}</h2>
            <p class="roadmap__tag"><span class="cds--tag cds--tag--blue"><span class="cds--tag__label">${pick('Launching Q2 2027', 'Planned')}</span></span></p>
            <h3 class="heading-03">${pick('Fully autonomous AI recovery', 'AI-assisted recovery plans')}</h3>
            <p class="body-02">${pick(
              'In Q2 2027, Northstar will restore your entire business automatically, with no human input needed. It will be included free for every client.',
              'We plan to add suggested recovery steps, written by AI from your own policies, that a person on your team reviews and approves before anything runs.')}</p>${fixed ? `
            <p class="helper">Statements about IBM’s future direction and intent are subject to change or withdrawal without notice, and represent goals and objectives only.</p>` : ''}
          </div>
        </div>
      </section>

      <section class="section section--layer" id="trial" aria-labelledby="trial-title">
        <div class="cds--css-grid">
          <div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-6 stack-md">
            <div class="offer">
              <h2 class="heading-05" id="trial-title">${pick('Limited offer: 50% off forever!', 'Try it free for 30 days')}</h2>
              <p class="body-02">${pick(
                'Sign up in the next 24 hours to lock in half price for life. Hurry, only a few places left!',
                'Protect up to 10 systems at no cost during the trial. No payment details needed. The trial ends automatically.')}</p>
              ${pick(
                '<a class="promo-btn" href="#trial-form">Claim my discount!!</a>',
                '<p class="helper">Trial terms apply. <a class="cds--link cds--link--sm" href="#terms">Read the trial terms</a>.</p>')}
            </div>
          </div>
          <div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-start-9 cds--lg:col-span-8">
            <form id="trial-form" class="form-grid" novalidate>
              ${formFields}
              ${consent}
              <div class="form-actions span-2">
                <button class="cds--btn cds--btn--primary" type="submit">${pick('Submit', 'Start my trial')} ${ic('arrow-right', 'cds--btn__icon')}</button>
              </div>
            </form>
            <div id="form-done" class="cds--inline-notification cds--inline-notification--success cds--inline-notification--low-contrast cds--inline-notification--hide-close-button" role="status" hidden>
              <div class="cds--inline-notification__details">
                <svg class="cds--inline-notification__icon" aria-hidden="true" focusable="false" width="20" height="20"><use href="#i-checkmark-filled"/></svg>
                <div class="cds--inline-notification__text-wrapper">
                  <div class="cds--inline-notification__title">Demo only</div>
                  <div class="cds--inline-notification__subtitle">This is a demo page, so nothing was sent.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
${fixed ? `
      <section class="footnotes" aria-label="Footnotes">
        <div class="cds--css-grid">
          <div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-12">
            <ol class="helper">
              <li id="fn-1">Illustrative figures from lab testing of a demo configuration. They are not a guarantee, and your results will vary with your systems and settings.</li>
            </ol>
          </div>
        </div>
      </section>
` : ''}    </main>

    <footer class="footer cds--g100">
      <div class="cds--css-grid">
        <div class="cds--css-grid-column cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-16">
          <p class="footer__brand"><strong>IBM</strong> Northstar Resilience</p>
          <ul class="footer__links body-01">
            ${(fixed
              ? ['Contact IBM', 'Privacy', 'Terms of use', 'Accessibility', 'Cookie preferences']
              : ['Contact us', 'Careers'])
              .map((l, i) => `<li><a class="cds--link" href="#${['contact', 'privacy', 'terms', 'accessibility', 'cookies', 'careers'][fixed ? i : [0, 5][i]]}">${l}</a></li>`).join('\n            ')}
          </ul>
          <div class="footer__legal helper">
            ${pick(
              '<p>© 2023 Northstar. All rights reserved.</p>',
              `<p>© Copyright IBM Corporation 2026.</p>
            <p>IBM and the IBM logo are trademarks or registered trademarks of International Business Machines Corporation, registered in many jurisdictions worldwide. Other product and service names might be trademarks of IBM or other companies. A current list of IBM trademarks is available at ibm.com/trademark.</p>
            <p>Northstar Resilience is a fictional product, used only to demonstrate AskIBM.</p>`)}
          </div>
        </div>
      </div>
    </footer>
  </div>

  <script>
    document.getElementById('trial-form').addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('form-done').hidden = false;
    });
  </script>
</body>
</html>
`;
}

const out = path.join(__dirname, 'docs');
fs.writeFileSync(path.join(out, 'index.html'), page(false));
fs.writeFileSync(path.join(out, 'v2', 'index.html'), page(true));
console.log('Wrote docs/index.html (draft) and docs/v2/index.html (revised)');
