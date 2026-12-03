import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { pages } from '../../../website/content.mjs';
import { verticalLinksEs } from '../../../website/shop-pages.mjs';
import {
 agencyAlternativesPath, crmComparisonPath, faqPath, partnerComparisonPath, pricingPath,
 spanishAgencyAlternatives, spanishCrmComparison, spanishFaq, spanishPartnerComparison, spanishPricing,
} from '../../../website/decision-pages.mjs';

const load = async path => new JSDOM(await readFile(`dist-site${path === '/' ? '/index' : path}.html`, 'utf8'));
const graphOf = doc => JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
const visibleFaq = doc => [...doc.querySelectorAll('main details')].map(item => ({
 question: item.querySelector('summary').textContent.trim(),
 answer: item.querySelector('p').textContent.trim(),
 // Everything a reader sees when the item is open, so schema cannot carry hidden text.
 shown: item.textContent.replace(/\s+/g, ' ').trim(),
}));

const newPages = [
 pricingPath, faqPath, crmComparisonPath, partnerComparisonPath, agencyAlternativesPath,
 spanishPricing, spanishFaq, spanishCrmComparison, spanishPartnerComparison, spanishAgencyAlternatives,
 ...verticalLinksEs.slice(1).map(([path]) => path),
];

test('FAQPage questions and answers are identical to the visible FAQ text on every page', async () => {
 for (const page of pages) {
  const { window } = await load(page.path);
  const faq = visibleFaq(window.document);
  const schema = graphOf(window.document).filter(node => node['@type'] === 'FAQPage');
  if (!faq.length) {
   assert.equal(schema.length, 0, `${page.path} has FAQPage schema without a visible FAQ`);
  } else {
   assert.equal(schema.length, 1, `${page.path} needs exactly one FAQPage`);
   assert.equal(schema[0].inLanguage, page.lang ?? 'en');
   assert.equal(schema[0].mainEntity.length, faq.length, `${page.path} FAQ count differs from schema`);
   schema[0].mainEntity.forEach((item, index) => {
    assert.equal(item['@type'], 'Question');
    assert.equal(item.name, faq[index].question, `${page.path} question ${index + 1}`);
    assert.equal(item.acceptedAnswer.text, faq[index].answer, `${page.path} answer ${index + 1}`);
    assert.ok(faq[index].shown.includes(item.name) && faq[index].shown.includes(item.acceptedAnswer.text));
   });
  }
  window.close();
 }
});

test('New pricing, FAQ, comparison and Spanish pages publish FAQ schema', async () => {
 for (const path of [...newPages, '/services/wrap-shop-crm', '/services/marketing-for-wrap-shops']) {
  assert.ok(pages.some(page => page.path === path), `${path} is not in the pages list`);
  const { window } = await load(path);
  assert.equal(window.document.querySelectorAll('h1').length, 1, `${path} needs one H1`);
  assert.ok(graphOf(window.document).some(node => node['@type'] === 'FAQPage'), `${path} has no FAQPage`);
  window.close();
 }
 for (const path of [faqPath, spanishFaq]) {
  const { window } = await load(path);
  const count = window.document.querySelectorAll('main details').length;
  assert.ok(count >= 10 && count <= 15, `${path} has ${count} questions`);
  window.close();
 }
});

test('Pricing restates only the approved prices, matching the offer terms', async () => {
 const terms = (await load('/legal/terms')).window.document.querySelector('main').textContent;
 for (const sentence of ['Websites start at $500.', 'The CRM license is $1,500 setup + $800/month.']) assert.ok(terms.includes(sentence));
 for (const [path, sentences] of [
  [pricingPath, ['Websites start at $500.', 'The CRM license is $1,500 setup + $800/month.', 'agreed in writing']],
  [spanishPricing, ['Los sitios web parten de $500.', 'La licencia del CRM tiene un costo inicial de $1,500 más $800 al mes.', 'se acuerdan por escrito']],
 ]) {
  const { window } = await load(path);
  const main = window.document.querySelector('main').textContent;
  for (const sentence of sentences) assert.ok(main.includes(sentence), `${path} is missing: ${sentence}`);
  const prices = [...main.matchAll(/\$[\d,]+/g)].map(([price]) => price);
  assert.deepEqual([...new Set(prices)].sort(), ['$1,500', '$500', '$800']);
  const business = graphOf(window.document).find(node => node['@type'].includes?.('Organization'));
  const specs = business.makesOffer.flatMap(offer => [offer.priceSpecification].flat());
  assert.deepEqual(specs.map(spec => spec.price ?? spec.minPrice).sort((a, b) => a - b), [500, 800, 1500]);
  assert.ok(specs.every(spec => spec.priceCurrency === 'USD'));
  window.close();
 }
});

test('New pages keep the email-only CTA and make no new offers', async () => {
 for (const path of newPages) {
  const { window } = await load(path);
  const main = window.document.querySelector('main');
  assert.ok(main.querySelector('a.cta[href^="mailto:"]'), `${path} needs the email CTA`);
  assert.doesNotMatch(main.textContent, /free (audit|trial|consultation)|discount|30-minute|book a (demo|call)|prueba gratis|descuento|auditor[ií]a gratis/i);
  window.close();
 }
});

test('Spanish specialty links stay in Spanish and are reciprocal with English', async () => {
 for (const [path] of verticalLinksEs) {
  assert.match(path, /^\/es\//);
  const page = pages.find(candidate => candidate.path === path);
  assert.ok(page?.englishPath, `${path} has no English counterpart`);
  const { window } = await load(page.englishPath);
  assert.equal(window.document.querySelector('link[hreflang="es"]').href, 'https://merkadagency.com' + path);
  window.close();
 }
});
