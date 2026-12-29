/************************************************************
 * backend/pathwayFinderEmail.js
 * The Pathway Finder results email: words, links and design.
 * Not a web module: browsers cannot call this file directly.
 *
 * Wix escapes "&" in links again when it sends, so links here
 * use a plain "&", and symbols are typed as real characters
 * instead of codes like "&rarr;". Please keep it that way.
 ************************************************************/
const SITE = 'https://wrenpenny5.wixstudio.com/oakbridge/';
const CATEGORY = SITE + 'category/';
const ALL_COURSES = CATEGORY + 'all-courses';
const FINDER = ALL_COURSES + '?section=pathway-finder';
const IMAGES = 'https://jhowlettconsulting-maker.github.io/oakbridge-trail-map/pathway-finder/email/';
// Wix test sites load the same images from the review commit, so they can be tested before the merge.
const TEST_IMAGES = 'https://raw.githubusercontent.com/jhowlettconsulting-maker/oakbridge-trail-map/0a39c7ec/pathway-finder/email/';

// TODO: Jen to supply Oakbridge's mailing address. The footer leaves it out until then.
const MAILING_ADDRESS = '';

const PATHWAYS = {
    'Evidential Mediumship': {
        accent: '#4A82B8', tint: '#E9F0F6', page: CATEGORY + 'mental-mediumship',
        subtitle: 'Develop a deeper understanding of communication with Spirit.',
        reasons: [
            { text: 'You’re curious about how communication with Spirit works.', from: ['q1a1', 'q2a1', 'q3a1'] },
            { text: 'You want to understand and trust the information you receive.', from: ['q3a1', 'q6a1'] },
            { text: 'You’re interested in developing your mediumship through practice and guidance.', from: ['q4a1'] }
        ],
        course: {
            title: 'Foundations I: Begin Your Mediumship Development',
            about: 'Build a foundation in evidential mediumship through practical exercises, guided instruction, and a deeper understanding of how you connect with Spirit.',
            image: 'evidential-mediumship.jpg',
            page: SITE + 'product-page/foundations-i-begin-your-mediumship-development'
        }
    },
    'Psychic Development': {
        accent: '#708CA6', tint: '#EDF0F4', page: CATEGORY + 'psychic-development',
        subtitle: 'Explore and strengthen your intuitive awareness.',
        reasons: [
            { text: 'You’re curious about the information you naturally pick up.', from: ['q1a2', 'q2a2'] },
            { text: 'You want to better understand your intuitive experiences.', from: ['q3a2', 'q4a2'] },
            { text: 'You’re ready to develop greater confidence in your perceptions.', from: ['q4a2', 'q6a2', 'q6a1'] }
        ],
        course: {
            title: 'Psychic Development I: Energetic Awareness & Psychism',
            about: 'Explore how you experience intuition and develop your awareness through practical exercises, discernment, and guided feedback.',
            image: 'psychic-development.jpg',
            page: SITE + 'product-page/psychic-development-i-energetic-awareness-psychism'
        }
    },
    'Trance Mediumship': {
        accent: '#4A8082', tint: '#E4EEEE', page: CATEGORY + 'trance-mediumship',
        subtitle: 'Explore the possibilities of expanded awareness.',
        reasons: [
            { text: 'You’re interested in exploring different states of awareness.', from: ['q1a3', 'q2a3'] },
            { text: 'You’re curious about the deeper relationship between consciousness and Spirit.', from: ['q3a3', 'q4a3'] },
            { text: 'You want to explore trance in a grounded, supportive environment.', from: ['q6a2', 'q6a4'] }
        ],
        course: {
            title: 'Introduction to Trance: Altered States & The Power',
            about: 'Develop an understanding of trance mediumship through guided experience, preparation, awareness, and responsible practice.',
            image: 'trance-mediumship.jpg',
            page: null // no public course page yet, so links go to the pathway page
        }
    },
    'Energy Healing': {
        accent: '#96C577', tint: '#EEF4E8', page: CATEGORY + 'energy-healing',
        subtitle: 'Develop a deeper understanding of energy and awareness.',
        reasons: [
            { text: 'You’re curious about how you experience and perceive energy.', from: ['q2a4'] },
            { text: 'You want to explore energy healing with greater understanding.', from: ['q1a4', 'q3a4', 'q4a4', 'q6a6'] },
            { text: 'You’re interested in developing a grounded, ethical practice.', from: ['q6a3', 'q6a2'] }
        ],
        course: {
            title: 'Foundations of Energy Healing',
            about: 'Explore energy awareness and practical approaches to energy healing, with an emphasis on ethics, boundaries, and responsible development.',
            image: 'energy-healing.jpg',
            page: null // no public course page yet, so links go to the pathway page
        }
    },
    'Astrology': {
        accent: '#E8C547', tint: '#F8F3E0', page: CATEGORY + 'astrology',
        subtitle: 'Explore astrology as a language of understanding.',
        reasons: [
            { text: 'You’re curious about the patterns and symbolism within astrology.', from: ['q1a5', 'q2a5', 'q4a5'] },
            { text: 'You want to understand birth charts beyond zodiac signs.', from: ['q1a5', 'q3a5'] },
            { text: 'You’re interested in astrology as a way to explore yourself and others.', from: ['q4a5', 'q6a5'] }
        ],
        course: null
    },
    'Personal Development': {
        accent: '#B5B39E', tint: '#E7EEE9', page: CATEGORY + 'personal-development',
        subtitle: 'A space to explore, reflect and grow.',
        reasons: [
            { text: 'You’re curious to understand yourself and your experiences more deeply.', from: ['q1a6', 'q2a6', 'q6a5'] },
            { text: 'You want to bring your spiritual understanding into everyday life.', from: ['q3a6'] },
            { text: 'You’re looking for a space to reflect and grow alongside others.', from: ['q4a6'] }
        ],
        course: {
            title: 'Maturing in the Spirit',
            about: 'Explore the relationship between personal growth and spiritual development, with guidance and a community of fellow learners.',
            image: 'personal-development.jpg',
            page: null // no public course page yet, so links go to the pathway page
        }
    }
};

// The quiz's three reasons come from questions 1-2, questions 3-4 and one
// question 6 answer. These cover answers with no pathway-specific line above.
const OPEN_REASONS = {
    q1a7: 'You’re starting from openness rather than a fixed idea of where you belong.',
    q2a7: 'You’re beginning from curiosity rather than a particular experience.',
    q3a7: 'You’d like solid foundations before choosing a direction.',
    q4a7: 'More than one way of learning appeals to you.',
    q6a1: 'You value clear evidence and honest feedback.',
    q6a2: 'You value grounding and discernment.',
    q6a3: 'You care about the ethical responsibility this work carries.',
    q6a4: 'You’d rather progress safely and gradually than rush ahead.',
    q6a5: 'You’re looking for personal meaning and self-understanding.',
    q6a6: 'You want practical ways to serve others.'
};
const SEVERAL_AREAS = 'You’re drawn to more than one area of development.';

/************************************************************
 * The quiz questions and answers, as the server knows them. The
 * quiz sends only answer codes (like q1a3), so nobody can put
 * their own words into an Oakbridge email. If the quiz wording
 * changes, change it here too.
 ************************************************************/
const MAX_CHOICES = { q6: 2 }; // every other question takes one answer

const QUESTIONS = {
    q1: {
        question: 'What is it that’s brought you here?',
        answers: {
            q1a1: 'I want to understand communication with loved ones in Spirit.',
            q1a2: 'I notice impressions about people, objects, or places.',
            q1a3: 'I am curious about altered states and deeper receptivity.',
            q1a4: 'I feel drawn to supporting others through healing energy.',
            q1a5: 'I want to understand patterns through birth charts and planetary cycles.',
            q1a6: 'I am moving through grief, change, sensitivity, or personal growth.',
            q1a7: 'I’m not sure yet – I only know I feel drawn to explore.'
        }
    },
    q2: {
        question: 'Which experience feels most familiar?',
        answers: {
            q2a1: 'Sensing the presence or personality of someone who has died.',
            q2a2: 'Knowing or feeling something about a living person without being told.',
            q2a3: 'Feeling intense heaviness, sleepiness, and closeness of Spirit during meditation, prayer, or spiritual practice.',
            q2a4: 'Noticing energy through my hands, body, or atmosphere.',
            q2a5: 'Recognizing meaningful patterns in personality, timing, or life events.',
            q2a6: 'Feeling deeply affected by loss, other people, or the world around me.',
            q2a7: 'None of these – I’m beginning from curiosity.'
        }
    },
    q3: {
        question: 'What would you most like to understand?',
        answers: {
            q3a1: 'How evidential communication with Spirit works.',
            q3a2: 'How intuition differs from assumption or imagination.',
            q3a3: 'How altered states can expand my mediumship and deepen my connection to Spirit.',
            q3a4: 'How to work with healing energy without forcing an outcome.',
            q3a5: 'How to interpret an astrological chart as an integrated whole.',
            q3a6: 'How spiritual understanding can support real human experiences.',
            q3a7: 'I need foundational knowledge before choosing.'
        }
    },
    q4: {
        question: 'What kind of learning draws you most?',
        answers: {
            q4a1: 'Practical exercises with evidence and feedback that come from a Spirit presence.',
            q4a2: 'Learning to interpret subtle impressions accurately from people, places, and objects.',
            q4a3: 'Learning to surrender to Spirit as deeply as I can.',
            q4a4: 'Using energy to create real, meaningful changes in my client’s wellbeing.',
            q4a5: 'Symbols, systems, patterns, and personalities.',
            q4a6: 'Reflection, conversation, and personal integration.',
            q4a7: 'A combination of these.'
        }
    },
    q5: {
        question: 'Where are you in your development?',
        answers: {
            q5a1: 'I am completely new.',
            q5a2: 'I have explored informally but have never taken a structured course.',
            q5a3: 'I have completed some development classes.',
            q5a4: 'I have an established practice and want to deepen it.',
            q5a5: 'I’m looking primarily for personal understanding, not practitioner training.'
        }
    },
    q6: {
        question: 'What matters most in the way you are taught?',
        answers: {
            q6a1: 'Clear evidence and honest feedback',
            q6a2: 'Grounding and discernment',
            q6a3: 'Ethical responsibility',
            q6a4: 'A safe, gradual progression',
            q6a5: 'Personal meaning and self-understanding',
            q6a6: 'Practical ways to serve others'
        }
    }
};

// Turns answer codes into [{ question, answers }]. Anything that is not a
// complete, genuine set of answers counts as no answers.
export function readAnswers(codes) {
    if (!Array.isArray(codes) || codes.length > 7) return [];
    const list = Object.entries(QUESTIONS).map(([id, { question, answers }]) => ({
        id, question,
        answers: Object.keys(answers).filter(code => codes.includes(code)).map(code => answers[code])
    }));
    const complete = list.every(q => q.answers.length >= 1 && q.answers.length <= (MAX_CHOICES[q.id] || 1));
    const known = list.reduce((sum, q) => sum + q.answers.length, 0) === codes.length;
    return complete && known ? list.map(({ question, answers }) => ({ question, answers })) : [];
}

// Readable text for the collection, one question per line.
export function answersAsText(list) {
    return list.map(({ question, answers }) => `${question} ${answers.join(' / ')}`).join('\n');
}

// Short versions of the quiz's reasons, based on the same answers and in the
// same order. The quiz lists the question 6 answer it explained first.
export function reasonsFor(pathway, codes) {
    if (!readAnswers(codes).length) return [];
    const reasons = [];
    const add = text => { if (text && !reasons.includes(text)) reasons.push(text); };
    const own = picks => PATHWAYS[pathway].reasons.filter(({ from }) => from.some(code => picks.includes(code)));
    const unused = picks => own(picks).find(({ text }) => !reasons.includes(text));

    for (const pair of [/^q[12]/, /^q[34]/]) {
        const picks = codes.filter(code => pair.test(code)).sort();
        const open = picks.find(code => OPEN_REASONS[code]);
        if (own(picks).length) add((unused(picks) || {}).text);
        else add(open ? OPEN_REASONS[open] : SEVERAL_AREAS);
    }
    const value = codes.find(code => code.startsWith('q6'));
    add((unused([value]) || {}).text || OPEN_REASONS[value]);
    return reasons;
}

const track = (url, content) => `${url}${url.includes('?') ? '&' : '?'}utm_source=pathway-finder&utm_medium=email&utm_campaign=results&utm_content=${content}`;
const esc = value => String(value).replace(/&(?=#|[a-z0-9])/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const href = url => String(url).replace(/["'<>\s]/g, encodeURIComponent);

const NAVY = '#3C4E63', TEAL = '#3F7275', BODY = '#303030', MUTED = '#6A7079', PAPER = '#F6F4EF', FINE = '#5E6670';
const SERIF = "font-family:'Marcellus','Iowan Old Style',Georgia,serif;font-weight:400;";
const SANS = "font-family:'Libre Franklin',-apple-system,'Helvetica Neue',Arial,sans-serif;";
const NBSP = '\u00A0';
const TABLE = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';

const para = (style, text) => `<p class="sans" style="margin:0;${SANS}${style}">${text}</p>`;
const eyebrow = (color, text) => para(`font-size:12px;line-height:16px;letter-spacing:2px;text-transform:uppercase;color:${color};font-weight:600;`, text);
const heading = (space, text) => `<h2 class="serif" style="margin:${space};${SERIF}font-size:24px;line-height:30px;color:${NAVY};">${text}</h2>`;
const rule = `<tr><td class="pad" style="padding:0 48px;"><table ${TABLE} width="100%"><tr><td height="1" style="height:1px;background:#E7E9E7;font-size:0;line-height:0;">${NBSP}</td></tr></table></td></tr>`;

// A pill button that Outlook on Windows draws with its own shape.
function button({ url, label, width, height, fill, color, border, padding, size }) {
    return `<!--[if mso]><v:roundrect href="${href(url)}" style="height:${height}px;v-text-anchor:middle;width:${width}px;" arcsize="50%" ${border ? `strokecolor="${border}"` : 'stroke="f"'} fillcolor="${fill}"><w:anchorlock/><center style="color:${color};font-family:Arial,sans-serif;font-size:${size}px;">${label}</center></v:roundrect><![endif]-->`
        + `<!--[if !mso]><!--><a href="${href(url)}" class="sans" style="display:inline-block;background:${fill};color:${color};text-decoration:none;${SANS}font-size:${size}px;line-height:20px;font-weight:500;padding:${padding};border-radius:999px;${border ? `border:1px solid ${border};` : ''}">${label}</a><!--<![endif]-->`;
}

// confirmUrl is set only when the visitor ticked "Keep me posted".
export function resultsEmail({ pathway, codes, confirmUrl, isTest }) {
    const images = isTest ? TEST_IMAGES : IMAGES;
    const own = Object.prototype.hasOwnProperty.call(PATHWAYS, pathway) ? PATHWAYS[pathway] : null;
    if (!own) throw Object.assign(new Error('unknown_pathway'), { code: 'unknown_pathway' });

    const name = esc(pathway);
    const answers = readAnswers(codes);
    const reasons = reasonsFor(pathway, codes);
    const others = Object.keys(PATHWAYS).filter(other => other !== pathway);
    const course = own.course;
    const links = {
        explore: track(own.page, 'explore'),
        course: track((course && course.page) || own.page, 'course'),
        all: track(ALL_COURSES, 'all-courses'),
        retake: track(FINDER, 'retake')
    };
    const courseLabel = course && course.page ? 'View the course' : `See ${pathway} courses`;
    const subject = `Your Oakbridge pathway: ${pathway}`;
    const preheader = confirmUrl
        ? `Your results, plus one quick step to get ${pathway} course updates.`
        : 'Where to begin, and why this pathway fits you.';
    const posted = `You asked us to let you know when new ${pathway} courses open. Tap below and press confirm on the page that opens, so we know it’s really you.`;
    const limit = 'The link works for 7 days. If you skip it, we won’t add you to anything.';
    const noCourse = 'Courses for this pathway are being finalized.';
    const why = 'You’re getting this because this address was entered in the Oakbridge Pathway Finder. If that wasn’t you, you can ignore it.';
    const textLink = (url, label) => `<a href="${href(url)}" style="color:${TEAL};text-decoration:none;border-bottom:1px solid #9FBDBE;">${esc(label)}${NBSP}→</a>`;

    const keepPosted = !confirmUrl ? '' : `
  <tr><td class="pad" style="padding:0 32px 40px;"><table ${TABLE} width="100%" style="background:${own.tint};border-radius:4px;"><tr><td class="panel" style="padding:28px 32px;">
    ${eyebrow(TEAL, 'One last step')}
    ${heading('8px 0 0', 'Confirm your course updates')}
    ${para(`margin-top:10px;font-size:15px;line-height:24px;color:${BODY};`, esc(posted))}
    <table ${TABLE} style="margin:20px 0 0;"><tr><td class="btn">${button({ url: confirmUrl, label: 'Keep me posted', width: 168, height: 48, fill: '#FFFFFF', color: NAVY, border: NAVY, padding: '13px 26px', size: 15 })}</td></tr></table>
    ${para(`margin-top:14px;font-size:13px;line-height:20px;color:${FINE};`, limit)}
  </td></tr></table></td></tr>`;

    const fits = !reasons.length ? '' : `
  ${rule}
  <tr><td class="pad" style="padding:36px 48px 8px;">
    ${heading('0 0 16px', 'Why this pathway fits you')}
    ${reasons.map(reason => `<table ${TABLE} width="100%" style="margin:0 0 12px;"><tr><td width="22" valign="top" style="width:22px;padding-top:10px;"><table ${TABLE}><tr><td width="8" height="8" style="width:8px;height:8px;border-radius:8px;background:${own.accent};font-size:0;line-height:0;">${NBSP}</td></tr></table></td><td class="sans" style="${SANS}font-size:16px;line-height:26px;color:${BODY};">${esc(reason)}</td></tr></table>`).join('')}
  </td></tr>`;

    const begin = `
  ${reasons.length ? '' : rule}
  <tr><td class="pad" style="padding:${reasons.length ? 28 : 36}px 48px 40px;">
    ${heading('0 0 16px', 'Where to begin')}
    ${course ? `<a href="${href(links.course)}" style="text-decoration:none;"><img src="${images}${course.image}" width="504" alt="${esc(course.title)}" style="display:block;width:100%;max-width:504px;height:auto;border:0;border-radius:4px;"></a>
    ${para(`margin-top:18px;font-size:12px;line-height:16px;letter-spacing:2px;text-transform:uppercase;color:${MUTED};font-weight:600;`, 'Beginning course')}
    <h3 class="serif" style="margin:6px 0 0;${SERIF}font-size:21px;line-height:28px;color:${NAVY};">${esc(course.title)}</h3>
    ${para(`margin-top:8px;font-size:15px;line-height:24px;color:${BODY};`, esc(course.about))}`
        : para(`font-size:15px;line-height:24px;color:${BODY};`, noCourse)}
    ${para('margin-top:14px;font-size:15px;line-height:22px;font-weight:600;', textLink(course ? links.course : links.explore, course ? courseLabel : `Explore ${pathway}`))}
  </td></tr>`;

    const told = !answers.length ? '' : `
  ${rule}
  <tr><td class="pad" style="padding:36px 48px 24px;">
    ${heading('0 0 4px', 'What you told us')}
    ${para(`margin-bottom:18px;font-size:14px;line-height:22px;color:${MUTED};`, 'Your answers shaped this recommendation.')}
    ${answers.map(q => para(`font-size:13px;line-height:20px;color:${MUTED};`, esc(q.question)) + para(`margin:2px 0 16px;font-size:15px;line-height:23px;color:${BODY};`, q.answers.map(esc).join('<br>'))).join('')}
  </td></tr>`;

    const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${esc(subject)}</title>
<link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;500;600&family=Marcellus&display=swap" rel="stylesheet">
<!--[if mso]><style>.serif{font-family:Georgia,serif!important}.sans{font-family:Arial,sans-serif!important}</style><![endif]-->
<style>
:root{color-scheme:light only;supported-color-schemes:light only}
body{margin:0;padding:0;background:${PAPER};-webkit-text-size-adjust:100%}
@media (max-width:620px){
.wrap{width:100%!important}
.pad{padding-left:24px!important;padding-right:24px!important}
.h1{font-size:32px!important;line-height:38px!important}
.btn a{display:block!important;text-align:center!important}
.panel{padding:24px!important}
}
</style>
</head>
<body style="margin:0;padding:0;background:${PAPER};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${esc(preheader)}${'\u034F\u200C\u00A0'.repeat(40)}</div>
<table ${TABLE} width="100%" style="background:${PAPER};"><tr><td align="center" style="padding:32px 12px 40px;">
<table ${TABLE} class="wrap" width="600" style="width:600px;max-width:600px;background:#FFFFFF;border-radius:4px;">
  <tr><td class="pad" align="center" style="padding:36px 48px 0;">
    <img src="${images}lotus.png" width="56" alt="" style="display:block;width:56px;height:auto;border:0;">
    ${para(`margin-top:10px;font-size:11px;line-height:16px;letter-spacing:2.6px;text-transform:uppercase;color:${NAVY};font-weight:500;`, 'Oakbridge Institute')}
  </td></tr>
  <tr><td class="pad" align="center" style="padding:36px 48px 0;">
    ${eyebrow(TEAL, 'Your pathway')}
    <h1 class="serif h1" style="margin:12px 0 0;${SERIF}font-size:40px;line-height:46px;letter-spacing:-0.4px;color:${NAVY};">${name}</h1>
    <table ${TABLE} style="margin:18px auto 0;"><tr><td width="48" height="2" style="width:48px;height:2px;background:${own.accent};font-size:0;line-height:0;">${NBSP}</td></tr></table>
    ${para(`margin-top:18px;font-size:17px;line-height:27px;color:${BODY};`, esc(own.subtitle))}
    ${para(`margin-top:12px;font-size:15px;line-height:24px;color:${MUTED};`, 'Here are your Pathway Finder results, saved so you can come back to them whenever you’re ready.')}
  </td></tr>
  <tr><td class="pad btn" align="center" style="padding:28px 48px 40px;">${button({ url: links.explore, label: `Explore my pathway${NBSP}${NBSP}→`, width: 260, height: 52, fill: NAVY, color: '#FFFFFF', padding: '16px 34px', size: 16 })}</td></tr>${keepPosted}${fits}${begin}${told}
  <tr><td class="pad" style="padding:0 32px 40px;"><table ${TABLE} width="100%" style="background:${PAPER};border-radius:4px;"><tr><td style="padding:24px 28px;">
    ${para(`margin-bottom:10px;font-size:15px;line-height:22px;color:${NAVY};font-weight:600;`, 'Curious about the others?')}
    ${para(`font-size:15px;line-height:30px;color:${NAVY};`, others.map(other => `<a href="${href(track(PATHWAYS[other].page, 'other-pathway'))}" style="color:${NAVY};text-decoration:none;white-space:nowrap;border-bottom:1px solid ${PATHWAYS[other].accent};">${esc(other)}</a>`).join(`${NBSP}${NBSP}·${NBSP} `))}
    ${para('margin-top:12px;font-size:14px;line-height:20px;font-weight:600;', `<a href="${href(links.all)}" style="color:${TEAL};text-decoration:none;">Browse all courses${NBSP}→</a>`)}
  </td></tr></table></td></tr>
</table>
<table ${TABLE} class="wrap" width="600" style="width:600px;max-width:600px;"><tr><td class="pad sans" align="center" style="padding:24px 48px 0;${SANS}font-size:12px;line-height:19px;color:${FINE};">
  ${why}<br><br><a href="${href(links.retake)}" style="color:${FINE};">Retake the Pathway Finder</a>${NBSP} · ${NBSP}Oakbridge Institute${MAILING_ADDRESS ? ` · ${esc(MAILING_ADDRESS)}` : ''}
</td></tr></table>
</td></tr></table>
</body>
</html>`;

    const text = [
        `YOUR PATHWAY\n${pathway}\n${own.subtitle}`,
        `Explore my pathway:\n${links.explore}`,
        ...(confirmUrl ? [`ONE LAST STEP: CONFIRM YOUR COURSE UPDATES\nYou asked us to let you know when new ${pathway} courses open. Open this link and press confirm on the page, so we know it’s really you:\n${confirmUrl}\n${limit}`] : []),
        ...(reasons.length ? [`WHY THIS PATHWAY FITS YOU\n${reasons.map(reason => `- ${reason}`).join('\n')}`] : []),
        `WHERE TO BEGIN\n${course ? `${course.title}\n${course.about}\n${courseLabel}:\n${links.course}` : `${noCourse}\nExplore ${pathway}:\n${links.explore}`}`,
        ...(answers.length ? [`WHAT YOU TOLD US\n${answers.map(q => `${q.question}\n${q.answers.join('\n')}`).join('\n\n')}`] : []),
        `CURIOUS ABOUT THE OTHERS?\n${others.map(other => `${other}: ${track(PATHWAYS[other].page, 'other-pathway')}`).join('\n')}`,
        `Browse all courses:\n${links.all}`,
        `${why}\nRetake the Pathway Finder: ${links.retake}\nOakbridge Institute${MAILING_ADDRESS ? ` · ${MAILING_ADDRESS}` : ''}`
    ].join('\n\n');

    return { subject, html, text };
}
