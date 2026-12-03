// Pricing, FAQ and comparison pages (CAM-430, CAM-431, CAM-432, CAM-433).
// Every factual statement restates approved copy from content.mjs, shop-pages.mjs,
// spanish.mjs, value-comparison.mjs or public/llms.txt. No competitor is named:
// other options are compared as categories, and their coverage is "varies" or
// "depends on setup", matching value-comparison.mjs.
import { crmPath, faqSection, marketingPath, phantomPath, shopLinks, verticalLinks, verticalLinksEs } from './shop-pages.mjs';
import { spanishContact, spanishCrm, spanishHome, spanishMarketing, spanishPhantom } from './spanish.mjs';
import { valueComparison } from './value-comparison.mjs';

export const pricingPath = '/pricing';
export const faqPath = '/resources/shop-marketing-and-crm-faq';
export const crmComparisonPath = '/resources/shop-crm-vs-spreadsheets-and-generic-crms';
export const partnerComparisonPath = '/resources/managed-marketing-vs-shop-software-vs-agency';
export const agencyAlternativesPath = '/resources/alternatives-to-a-general-marketing-agency';

export const spanishPricing = '/es/servicios/precios';
export const spanishFaq = '/es/recursos/preguntas-frecuentes-marketing-y-crm';
export const spanishCrmComparison = '/es/recursos/crm-para-talleres-vs-hojas-de-calculo';
export const spanishPartnerComparison = '/es/recursos/marketing-gestionado-vs-software-vs-agencia';
export const spanishAgencyAlternatives = '/es/recursos/alternativas-a-una-agencia-de-marketing-general';

// Exact approved price sentences (legal/terms).
const websitePrice = 'Websites start at $500.';
const crmPrice = 'The CRM license is $1,500 setup + $800/month.';
const websitePriceEs = 'Los sitios web parten de $500.';
const crmPriceEs = 'La licencia del CRM tiene un costo inicial de $1,500 más $800 al mes.';

export const decisionLinks = [
 [pricingPath, 'Pricing'],
 [faqPath, 'Shop marketing and CRM FAQ'],
 [crmComparisonPath, 'Shop CRM vs spreadsheets and generic CRMs'],
 [partnerComparisonPath, 'Managed marketing vs shop software vs a typical agency'],
 [agencyAlternativesPath, 'Alternatives to a general marketing agency'],
];
export const decisionLinksEs = [
 [spanishPricing, 'Precios'],
 [spanishFaq, 'Preguntas frecuentes sobre marketing y CRM'],
 [spanishCrmComparison, 'CRM para talleres vs hojas de cálculo y CRM genéricos'],
 [spanishPartnerComparison, 'Marketing gestionado vs software para talleres vs agencia típica'],
 [spanishAgencyAlternatives, 'Alternativas a una agencia de marketing general'],
];

const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
const linkList = links => list(shopLinks(links));

// Same accessible table pattern as value-comparison.mjs.
function comparisonTable(id, caption, columns, rows) {
 return `<div class="comparison-scroll" role="region" aria-labelledby="${id}" tabindex="0">
<table class="wide-comparison"><caption id="${id}">${caption}</caption>
<thead><tr>${columns.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
<tbody>${rows.map(([label, ...cells]) => `<tr><th scope="row">${label}</th>${cells.map(cell =>
 `<td>${cell.startsWith('Yes') || cell.startsWith('Sí') ? '<span aria-hidden="true">✓</span> ' : ''}${cell}</td>`,
).join('')}</tr>`).join('')}</tbody>
</table>
</div>`;
}

const crmFeatures = [
 '<strong>Website leads and contacts.</strong> Connect your shop website to bring lead and quote requests into the CRM.',
 '<strong>Sales pipeline.</strong> See which requests are new, which have a quote and which need follow-up.',
 '<strong>Quotes and invoices.</strong> Create quotes for the work and prepare invoices for accepted jobs.',
 '<strong>Review requests.</strong> Ask customers for a review after the job is complete.',
 '<strong>Email campaigns.</strong> Send shop updates and follow-up email from your verified domain through your shop’s Resend account.',
 '<strong>Click-to-call.</strong> Start a call from the customer’s record using the device’s calling app.',
 '<strong>Staff access and branding.</strong> Invite staff, assign roles and set up your shop profile.',
];
const crmFeaturesEs = [
 '<strong>Solicitudes web y contactos.</strong> Conecta el sitio de tu taller para recibir solicitudes y guardarlas en el CRM.',
 '<strong>Etapas de venta.</strong> Consulta qué solicitudes son nuevas, cuáles ya tienen cotización y a cuáles debes dar seguimiento.',
 '<strong>Cotizaciones y facturas.</strong> Prepara la cotización y factura los trabajos aceptados.',
 '<strong>Solicitudes de reseñas.</strong> Pide una reseña al cliente cuando termines el trabajo.',
 '<strong>Campañas de correo.</strong> Envía novedades y mensajes de seguimiento desde tu dominio verificado con la cuenta de Resend de tu taller.',
 '<strong>Llamadas con un clic.</strong> Inicia una llamada desde la ficha del cliente con la aplicación de llamadas de tu dispositivo.',
 '<strong>Acceso del equipo.</strong> Invita al personal, asigna permisos y configura el perfil y la marca del taller.',
];

const exploreEn = () => `<h2>Explore services and specialties</h2>
<p>See the <a href="${crmPath}">shop CRM</a>, <a href="${marketingPath}">shop marketing</a>, <a href="${pricingPath}">pricing</a> and how Camilo uses both at <a href="${phantomPath}">Phantom Wraps &amp; Coatings</a>. Marketing and CRM by specialty:</p>
${linkList(verticalLinks)}`;
const exploreEs = () => `<h2>Conoce los servicios y las especialidades</h2>
<p>Conoce el <a href="${spanishCrm}">CRM para talleres</a>, el <a href="${spanishMarketing}">servicio de marketing</a>, los <a href="${spanishPricing}">precios</a> y cómo Camilo usa ambos en <a href="${spanishPhantom}">Phantom Wraps &amp; Coatings</a>. Marketing y CRM por especialidad:</p>
${linkList(verticalLinksEs)}`;

const closingEn = contactLink => `<h2>Talk to Camilo about your shop</h2><p>Email Camilo with your shop name and city, your current website and how you receive and follow up on quote requests. Your inquiry starts a scope discussion; it is not a booking or an agreement to begin work. See <a href="/contact">what to include in your email</a>.</p>
${contactLink}`;
const closingEs = contact => `<h2>Cuéntale a Camilo sobre tu taller</h2><p>Escríbele a Camilo con el nombre y la ciudad de tu taller, tu sitio web actual y cómo recibes y das seguimiento a las solicitudes de cotización. Tu correo inicia una conversación sobre el alcance; no es una reservación ni un acuerdo para empezar el trabajo.</p>
${contact}`;

export function decisionPages(contactLink) {
 const faq = entries => faqSection('Frequently asked questions', entries);
 return [
  {
   path: pricingPath,
   title: 'Pricing for Shop Websites & CRM License | MerkadAgency',
   description: `${websitePrice} ${crmPrice} Managed-marketing scope and price are agreed in writing.`,
   heading: 'Pricing for shop websites and the CRM.',
   body: `
<p class="intro">${websitePrice} ${crmPrice} The scope and price of managed marketing are agreed in writing.</p>
${contactLink}
<h2>Websites: from $500</h2>
<p>Show your work, explain your services, and tell customers what to send for a quote. ${websitePrice} The written agreement sets the pages, content and functions included, along with the final scope, price and timing.</p>
<p>Explore <a href="/services/website-development">website development</a> for a new site or redesign, or <a href="${marketingPath}">shop marketing</a> for portfolio websites, local SEO and quote follow-up.</p>
<h2>CRM license: $1,500 setup + $800/month</h2>
<p>${crmPrice} It keeps website leads, quotes, invoices and follow-up in one workspace:</p>
${list(crmFeatures)}
<p>See the <a href="${crmPath}">shop CRM</a> for details.</p>
<h2>Managed marketing: agreed in writing</h2>
<p>Shops that want hands-on marketing can work with the same partner for ads, their Google Business Profile, reviews and follow-up. The scope and price of managed marketing are agreed in writing and are not published on this website. Compare <a href="${partnerComparisonPath}">managed marketing, shop software and a typical agency</a>.</p>
<h2>What is not included</h2>
${list([
 'External tools or integrations that are not named in your written agreement. Availability, account ownership, fees and data handling are confirmed before a tool is included.',
 'Ongoing editing, hosting or support, unless your written agreement includes them.',
 'Your shop’s Resend account. Your shop connects its own Resend account to send email from its verified domain.',
 'Managed marketing, unless its scope and price are agreed in writing.',
 'Features marked coming soon, such as an AI receptionist and promotional calls with customer consent.',
 'A promised delivery date, search ranking, lead volume or revenue result.',
])}
<h2>How to start</h2>
<ol><li><strong>Email Camilo.</strong> Include your shop name and city, your current website and how you receive and follow up on quote requests.</li><li><strong>Clarify the request.</strong> Discuss the pages and functions, the CRM setup or the marketing work your shop needs.</li><li><strong>Confirm the agreement.</strong> Before work begins, agree scope, price, timing, payment arrangements and responsibilities in writing.</li></ol>
<p>Your inquiry starts a scope discussion; it is not a booking. This website does not collect payments. Read the <a href="/legal/terms">website and CRM offer terms</a>.</p>
${contactLink}
${faq([
 ['Are these prices final?', `${websitePrice} The written agreement sets the final scope, price and timing. ${crmPrice}`],
 ['Why is managed-marketing pricing not listed?', 'Managed marketing can cover ads, your Google Business Profile, reviews and follow-up. Its scope and price are agreed in writing for each shop.'],
 ['How are payments arranged?', 'Camilo confirms invoicing and payment arrangements directly after the scope is agreed. This website does not collect payments.'],
])}
<p>More answers: <a href="${faqPath}">shop marketing and CRM FAQ</a>.</p>`,
  },
  {
   path: faqPath,
   title: 'Shop Marketing & CRM FAQ | MerkadAgency',
   description: 'Answers about the MerkadAgency CRM, portfolio websites, local search, quote follow-up, email from your domain, Spanish support and approved pricing.',
   heading: 'Shop marketing and CRM questions, answered.',
   body: `
<p class="intro">Short answers to the questions shop owners ask about MerkadAgency’s websites, local marketing and CRM. Prices and scope on this page match the <a href="${pricingPath}">pricing page</a> and the <a href="/legal/terms">offer terms</a>.</p>
${contactLink}
<h2>CRM</h2>
<details><summary>What does the MerkadAgency CRM include?</summary><p>Website leads and contacts, a sales pipeline, quotes and invoices, review requests, email campaigns, click-to-call, and staff access and branding. See the <a href="${crmPath}">shop CRM</a>.</p></details>
<details><summary>How much is the CRM license?</summary><p>${crmPrice}</p></details>
<details><summary>Can the CRM send email from my shop’s domain?</summary><p>Yes. Your shop connects its own Resend account and sends from its verified domain.</p></details>
<details><summary>Who follows up on quote requests?</summary><p>Agree who reviews incoming requests, asks for missing details, and follows up after a quote goes out. The CRM sales pipeline shows which requests are new, which have a quote and which need follow-up.</p></details>
<details><summary>Can my shop use its existing website with the CRM?</summary><p>Email Camilo with your current URL and how you receive quote requests. Discuss what’s required to connect the website to the CRM.</p></details>
<details><summary>Is the AI receptionist available?</summary><p>Not yet. An AI receptionist and promotional calls with customer consent are marked as coming soon.</p></details>
<h2>Websites and local search</h2>
<details><summary>What should a shop portfolio website show?</summary><p>Organize approved job photos by the services your shop offers. Explain the vehicle, coverage, and work shown so customers can find examples relevant to their project.</p></details>
<details><summary>What details should customers send for a quote?</summary><p>Start with the vehicle year, make, and model, the requested service, and the desired coverage. A full wrap, a front-end PPF install and an interior detail each need different details.</p></details>
<details><summary>How do I keep my local search details consistent?</summary><p>Publish accurate services, location, hours, and contact details, and keep them consistent with your Google Business Profile. Use relevant job photos to show the work you do.</p></details>
<h2>Pricing, language and scope</h2>
<details><summary>How much does a website cost?</summary><p>${websitePrice} The written agreement sets the final scope, price and timing.</p></details>
<details><summary>How is managed marketing priced?</summary><p>Shops that want hands-on marketing can work with the same partner for ads, their Google Business Profile, reviews and follow-up. Its scope and price are agreed in writing.</p></details>
<details><summary>Do you work in Spanish?</summary><p>Yes. MerkadAgency works in English and Spanish, and key pages of this website are available in <a href="${spanishHome}">Spanish</a>.</p></details>
<details><summary>What does the Phantom Wraps page show?</summary><p>Phantom Wraps &amp; Coatings is Camilo Reyna’s own wrap shop in Austin. MerkadAgency built the shop’s website, and Camilo uses the CRM there for leads, quote intake, and email. The page also shows a silver-to-pink GMC Sierra wrap. See the <a href="${phantomPath}">Phantom Wraps project</a>.</p></details>
<details><summary>Which shops do you work with?</summary><p>Shop marketing and the CRM are built for wrap, PPF, tint, ceramic coating and detailing shops. Camilo also takes website inquiries from other businesses.</p></details>
<details><summary>What does MerkadAgency not do?</summary><p>MerkadAgency does not promise a particular delivery date, search ranking, lead volume or revenue result. This website does not collect payments and has no inquiry form; contact is by email.</p></details>
<h2>Compare your options</h2>
${linkList(decisionLinks.slice(2))}
${exploreEn()}
${closingEn(contactLink)}`,
  },
  {
   path: crmComparisonPath,
   title: 'Shop CRM vs Spreadsheets & Generic CRMs | MerkadAgency',
   description: 'Compare a shop CRM with spreadsheets and generic CRMs for quote requests, pipeline, invoices, review requests and email from your own domain.',
   heading: 'Shop CRM vs spreadsheets and generic CRMs.',
   body: `
<p class="intro">Compare three ways to keep track of quote requests: a spreadsheet, a general-purpose CRM, or the MerkadAgency CRM built only for wrap, PPF, tint, ceramic coating and detailing shops.</p>
${contactLink}
<h2>Who this comparison is for</h2>
${list([
 'Shop owners who receive quote requests from their website and want them in one place with contacts, quotes and follow-up.',
 'Teams where more than one person reviews requests and needs to see which ones still need a reply.',
 'Shops that want to send follow-up and update email from their own verified domain.',
])}
<h2>Who it is not for</h2>
${list([
 `Businesses outside wrap, PPF, tint, ceramic coating and detailing work. For a website on its own, see <a href="/services/website-development">website development</a>.`,
 'Shops that only need a list of names and phone numbers. A spreadsheet may be enough for that.',
])}
<h2>What does a shop need to track?</h2>
<p>Quotes depend on details: the vehicle year, make and model, the requested service and the desired coverage. Each specialty adds its own notes, such as requested panels for PPF, windows and film for tint, paint condition for ceramic coating, and interior condition for detailing.</p>
<h2>How do the options compare?</h2>
<p>Spreadsheets and generic CRMs can be set up in many ways, so their coverage depends on the product and on your setup.</p>
${comparisonTable('crm-comparison-caption', 'Compare ways to track shop quote requests', ['What your shop needs', 'Spreadsheet', 'Generic CRM', 'MerkadAgency CRM'], [
 ['Website quote requests arrive in one place', 'Depends on setup', 'Varies', 'Yes'],
 ['Pipeline of new, quoted and follow-up requests', 'Depends on setup', 'Varies', 'Yes'],
 ['Quotes and invoices', 'Depends on setup', 'Varies', 'Yes'],
 ['Review requests after the job', 'Depends on setup', 'Varies', 'Yes'],
 ['Email campaigns from your verified domain', 'Depends on setup', 'Varies', 'Yes, through your shop’s Resend account'],
 ['Click-to-call from the customer record', 'Depends on setup', 'Varies', 'Yes'],
 ['Staff roles and shop branding', 'Depends on setup', 'Varies', 'Yes'],
 ['Built only for wrap, PPF, tint, ceramic coating and detailing shops', 'Varies', 'Varies', 'Yes'],
 ['Used in our own Austin shop, Phantom Wraps', 'Varies', 'Varies', 'Yes'],
 ['AI receptionist and promotional calls with customer consent', 'Varies', 'Varies', 'Coming soon'],
])}
<h2>Questions to ask before you choose</h2>
${list([
 'Where do website quote requests land, and who sees them first?',
 'How does the team see which quotes still need follow-up?',
 'Where are quotes and invoices prepared?',
 'Which domain and account send follow-up email?',
 'Can each staff member have their own access and role?',
])}
<h2>What does the MerkadAgency CRM cost?</h2>
<p>${crmPrice} Shops that want hands-on marketing can also work with the same partner; that scope is agreed in writing. See <a href="${pricingPath}">pricing</a>.</p>
${exploreEn()}
${faq([
 ['What does the MerkadAgency CRM include?', 'Website leads and contacts, a sales pipeline, quotes and invoices, review requests, email campaigns, click-to-call, and staff access and branding.'],
 ['Whose email account sends CRM email?', 'Your shop connects its own Resend account and sends from its verified domain.'],
 ['Is the AI receptionist available now?', 'Not yet. An AI receptionist and promotional calls with customer consent are marked as coming soon.'],
])}
${closingEn(contactLink)}`,
  },
  {
   path: partnerComparisonPath,
   title: 'Managed Marketing vs Shop Software vs a Typical Agency | MerkadAgency',
   description: 'Compare one partner for ads, Google Business Profile, reviews, follow-up and the CRM with shop software and a typical marketing agency.',
   heading: 'Managed marketing, shop software or a typical agency?',
   body: `
<p class="intro">Compare working with one partner for marketing and the CRM against running shop software yourself or hiring a typical agency.</p>
${contactLink}
<h2>Who this comparison is for</h2>
${list([
 'Shop owners who want ads, their Google Business Profile, reviews and customer follow-up handled by the same partner that provides the CRM.',
 'Owners who would rather work with one partner than coordinate several tools and an agency.',
 'Shops that serve customers in English and Spanish.',
])}
<h2>Who it is not for</h2>
${list([
 `Shops that want software only. The CRM can be licensed on its own: ${crmPrice.charAt(0).toLowerCase() + crmPrice.slice(1)}`,
 `Shops that only need a website. ${websitePrice} See <a href="/services/website-development">website development</a>.`,
 'Businesses outside wrap, PPF, tint, ceramic coating and detailing work.',
])}
<h2>What does each option mean?</h2>
${list([
 '<strong>Shop software.</strong> A tool your team runs. What it covers varies by product, and your team still does the marketing and follow-up work.',
 '<strong>Typical agency.</strong> What is included varies by agency. Ask whether it manages ads, your Google Business Profile, reviews and follow-up, and whether a CRM is part of the work.',
 '<strong>MerkadAgency.</strong> One partner for ads, your Google Business Profile, reviews and follow-up, with the CRM included. Scope and price are agreed in writing.',
])}
${valueComparison('en')}
<h2>Questions to ask any option</h2>
${list([
 'Who runs the ads and who approves them?',
 'Who keeps your Google Business Profile details consistent with your website?',
 'Who asks customers for reviews after a job?',
 'Who follows up on quote requests, and where is that work recorded?',
 'Which work is agreed in writing, and what is excluded?',
])}
${exploreEn()}
${faq([
 ['Is the CRM included with managed marketing?', 'Yes. When MerkadAgency manages your marketing, the CRM is included. The scope of managed marketing is agreed in writing.'],
 ['What does managed marketing cost?', `Its scope and price are agreed in writing and are not published on this website. On its own, the CRM license is $1,500 setup + $800/month.`],
 ['Which features are not available yet?', 'An AI receptionist and promotional calls with customer consent are marked as coming soon.'],
])}
${closingEn(contactLink)}`,
  },
  {
   path: agencyAlternativesPath,
   title: 'Alternatives to a General Marketing Agency for Vehicle-Service Shops | MerkadAgency',
   description: 'Options for vehicle-service shops besides a general marketing agency: run it in-house, start with a website, license a shop CRM or use one shop-focused partner.',
   heading: 'Alternatives to a general marketing agency for your shop.',
   body: `
<p class="intro">A general marketing agency is one option. Shops can also keep marketing in-house, start with a website, license a CRM and run follow-up themselves, or work with one partner that focuses on wrap, PPF, tint, ceramic coating and detailing shops.</p>
${contactLink}
<h2>Who this guide is for</h2>
${list([
 'Shop owners deciding how to get found locally and follow up on quotes.',
 'Shops that want to compare options before talking to any provider.',
])}
<h2>Who it is not for</h2>
${list([
 'Businesses outside wrap, PPF, tint, ceramic coating and detailing work looking for shop marketing or the CRM. Camilo also takes website inquiries from other businesses through <a href="/services/website-development">website development</a>.',
 'Anyone looking for a guaranteed search ranking or lead volume. MerkadAgency does not promise either.',
])}
<h2>Four options to compare</h2>
<ol>
<li><strong>Keep marketing in-house.</strong> Publish accurate services, location, hours, and contact details, and keep them consistent with your Google Business Profile. Show approved job photos and answer customers’ common questions on your website.</li>
<li><strong>Start with a website.</strong> ${websitePrice} The written agreement sets the pages, content and functions included.</li>
<li><strong>License the CRM and run follow-up yourself.</strong> ${crmPrice} Your team handles website leads, quotes, invoices, review requests and email campaigns in one workspace.</li>
<li><strong>Work with one shop-focused partner.</strong> MerkadAgency can handle ads, your Google Business Profile, reviews and follow-up, with the CRM included. Scope and price are agreed in writing.</li>
</ol>
<p>Compare the last two in detail: <a href="${crmComparisonPath}">shop CRM vs spreadsheets and generic CRMs</a> and <a href="${partnerComparisonPath}">managed marketing vs shop software vs a typical agency</a>.</p>
<h2>What to ask a general agency</h2>
${list([
 'Will it show approved job photos organized by the services your shop offers?',
 'Does it know which vehicle and coverage details your team needs to quote a job?',
 'Who reviews incoming requests and follows up after a quote goes out?',
 'Does it work in Spanish if your customers need it?',
 'What is agreed in writing, and does it promise rankings or lead volumes?',
])}
${exploreEn()}
${faq([
 ['Do I need an agency to market my shop?', 'No. You can keep your website, Google Business Profile and quote follow-up in-house. The options on this page show where MerkadAgency can help if you want it.'],
 ['Does MerkadAgency work only with automotive shops?', 'Shop marketing and the CRM are built for wrap, PPF, tint, ceramic coating and detailing shops. Camilo also takes website inquiries from other businesses.'],
 ['Does MerkadAgency guarantee rankings or leads?', 'No. MerkadAgency does not promise a particular delivery date, search ranking, lead volume or revenue result.'],
])}
${closingEn(contactLink)}`,
  },
 ];
}

export function spanishDecisionPages(email) {
 const contact = spanishContact(email);
 const faq = entries => faqSection('Preguntas frecuentes', entries);
 return [
  {
   path: spanishPricing,
   englishPath: pricingPath,
   title: 'Precios de sitios web y licencia del CRM para talleres | MerkadAgency',
   description: `${websitePriceEs} ${crmPriceEs} El alcance y el precio del marketing gestionado se acuerdan por escrito.`,
   heading: 'Precios de sitios web y del CRM para talleres.',
   body: `
<p class="intro">${websitePriceEs} ${crmPriceEs} El alcance y el precio del marketing gestionado se acuerdan por escrito.</p>
${contact}
<h2>Sitios web: desde $500</h2>
<p>Muestra tu trabajo, explica tus servicios y dile a tus clientes qué datos enviar para cotizar. ${websitePriceEs} El acuerdo por escrito define las páginas, los contenidos y las funciones incluidas, así como el alcance, el precio y los plazos finales.</p>
<p>Conoce el <a href="${spanishMarketing}">servicio de marketing</a> o el <a href="/services/website-development" hreflang="en">servicio de desarrollo web (en inglés)</a>.</p>
<h2>Licencia del CRM: $1,500 más $800 al mes</h2>
<p>${crmPriceEs} Reúne solicitudes web, cotizaciones, facturas y seguimiento en un solo lugar:</p>
${list(crmFeaturesEs)}
<p>Conoce el <a href="${spanishCrm}">CRM para talleres</a>.</p>
<h2>Marketing gestionado: se acuerda por escrito</h2>
<p>Si también quieres delegar el marketing, puedes trabajar con el mismo equipo para gestionar anuncios, tu Perfil de Empresa de Google, reseñas y seguimiento. El alcance y el precio del marketing gestionado se acuerdan por escrito y no se publican en este sitio. Compara el <a href="${spanishPartnerComparison}">marketing gestionado, el software para talleres y una agencia típica</a>.</p>
<h2>Qué no está incluido</h2>
${list([
 'Herramientas o integraciones externas que no aparezcan en tu acuerdo por escrito. La disponibilidad, la propiedad de las cuentas, los costos y el manejo de datos se confirman antes de incluir una herramienta.',
 'Edición, hospedaje o soporte continuos, a menos que tu acuerdo por escrito los incluya.',
 'La cuenta de Resend de tu taller. Tu taller conecta su propia cuenta de Resend para enviar correos desde su dominio verificado.',
 'El marketing gestionado, a menos que su alcance y precio se acuerden por escrito.',
 'Las funciones marcadas como próximamente, como la recepcionista con IA y las llamadas promocionales con el consentimiento del cliente.',
 'Una fecha de entrega, posición en buscadores, volumen de solicitudes o resultado de ventas garantizados.',
])}
<h2>Cómo empezar</h2>
<ol><li><strong>Escríbele a Camilo.</strong> Incluye el nombre y la ciudad de tu taller, tu sitio web actual y cómo recibes y das seguimiento a las solicitudes de cotización.</li><li><strong>Aclaren la solicitud.</strong> Hablen sobre las páginas y funciones, la configuración del CRM o el marketing que necesita tu taller.</li><li><strong>Confirmen el acuerdo.</strong> Antes de empezar, acuerden por escrito el alcance, el precio, los plazos, la forma de pago y las responsabilidades.</li></ol>
<p>Tu correo inicia una conversación sobre el alcance; no es una reservación. Este sitio no cobra pagos. Consulta los <a href="/legal/terms" hreflang="en">términos de la oferta (en inglés)</a>.</p>
${contact}
${faq([
 ['¿Estos precios son finales?', `${websitePriceEs} El acuerdo por escrito define el alcance, el precio y los plazos finales. ${crmPriceEs}`],
 ['¿Por qué no se publica el precio del marketing gestionado?', 'El marketing gestionado puede incluir anuncios, tu Perfil de Empresa de Google, reseñas y seguimiento. Su alcance y precio se acuerdan por escrito con cada taller.'],
 ['¿Cómo se pagan los servicios?', 'Camilo confirma la facturación y la forma de pago directamente después de acordar el alcance. Este sitio no cobra pagos.'],
])}
<p>Más respuestas: <a href="${spanishFaq}">preguntas frecuentes sobre marketing y CRM</a>.</p>`,
  },
  {
   path: spanishFaq,
   englishPath: faqPath,
   title: 'Preguntas frecuentes sobre marketing y CRM para talleres | MerkadAgency',
   description: 'Respuestas sobre el CRM de MerkadAgency, portafolios web, búsquedas locales, seguimiento de cotizaciones, correos desde tu dominio, atención en español y precios.',
   heading: 'Preguntas frecuentes sobre marketing y CRM para talleres.',
   body: `
<p class="intro">Respuestas breves a las preguntas que hacen los dueños de talleres sobre los sitios web, el marketing local y el CRM de MerkadAgency. Los precios y el alcance coinciden con la página de <a href="${spanishPricing}">precios</a>.</p>
${contact}
<h2>CRM</h2>
<details><summary>¿Qué incluye el CRM de MerkadAgency?</summary><p>Solicitudes web y contactos, etapas de venta, cotizaciones y facturas, solicitudes de reseñas, campañas de correo, llamadas con un clic y acceso del equipo. Conoce el <a href="${spanishCrm}">CRM para talleres</a>.</p></details>
<details><summary>¿Cuánto cuesta la licencia del CRM?</summary><p>${crmPriceEs}</p></details>
<details><summary>¿El CRM puede enviar correos desde el dominio de mi taller?</summary><p>Sí. Conecta la cuenta de Resend de tu taller y envía los mensajes desde tu dominio verificado.</p></details>
<details><summary>¿Quién da seguimiento a las cotizaciones?</summary><p>Define quién revisa las solicitudes, pide información faltante y vuelve a contactar al cliente. Las etapas de venta del CRM muestran qué solicitudes son nuevas, cuáles ya tienen cotización y a cuáles debes dar seguimiento.</p></details>
<details><summary>¿Puedo usar el sitio web que ya tengo con el CRM?</summary><p>Envíale a Camilo la dirección del sitio y explica cómo recibes cotizaciones. Así podrán revisar qué hace falta para conectarlo al CRM.</p></details>
<details><summary>¿Ya está disponible la recepcionista con IA?</summary><p>Todavía no. La recepcionista con IA y las llamadas promocionales con el consentimiento del cliente están marcadas como próximamente.</p></details>
<h2>Sitios web y búsquedas locales</h2>
<details><summary>¿Qué debe mostrar el portafolio web de un taller?</summary><p>Agrupa las fotos que tienes permiso de publicar por servicio. Indica el vehículo, las áreas que trabajaste y el acabado para que cada cliente encuentre un ejemplo parecido a lo que busca.</p></details>
<details><summary>¿Qué datos deben enviar los clientes para cotizar?</summary><p>Pide el año, la marca y el modelo del vehículo, el servicio solicitado y las zonas que se van a trabajar. Una rotulación completa, un PPF frontal y un detallado interior requieren datos distintos.</p></details>
<details><summary>¿Cómo mantengo al día mis datos en búsquedas locales?</summary><p>Publica tus servicios, horarios y zona de atención. Mantén esos datos al día en tu sitio y en el Perfil de Empresa de Google, y muestra fotos de trabajos reales.</p></details>
<h2>Precios, idioma y alcance</h2>
<details><summary>¿Cuánto cuesta un sitio web?</summary><p>${websitePriceEs} El acuerdo por escrito define el alcance, el precio y los plazos finales.</p></details>
<details><summary>¿Cómo se cotiza el marketing gestionado?</summary><p>Si quieres delegar el marketing, puedes trabajar con el mismo equipo para gestionar anuncios, tu Perfil de Empresa de Google, reseñas y seguimiento. El alcance y el precio se acuerdan por escrito.</p></details>
<details><summary>¿Atienden en español?</summary><p>Sí. MerkadAgency trabaja en inglés y en español, y las páginas principales de este sitio están disponibles en <a href="${spanishHome}">español</a>.</p></details>
<details><summary>¿Qué muestra la página de Phantom Wraps?</summary><p>Phantom Wraps &amp; Coatings es el taller de Camilo Reyna en Austin. MerkadAgency creó su sitio web y Camilo usa el CRM para gestionar solicitudes, cotizaciones y correos. La página también muestra el cambio de color de una GMC Sierra de plata a rosa. Ve el <a href="${spanishPhantom}">proyecto de Phantom Wraps</a>.</p></details>
<details><summary>¿Con qué talleres trabajan?</summary><p>El marketing y el CRM están diseñados para talleres de rotulación, PPF, polarizado, recubrimiento cerámico y detallado. Camilo también recibe consultas de sitios web de otros negocios.</p></details>
<details><summary>¿Qué no hace MerkadAgency?</summary><p>MerkadAgency no promete una fecha de entrega, una posición en buscadores, un volumen de solicitudes ni un resultado de ventas. Este sitio no cobra pagos ni tiene formularios; el contacto es por correo.</p></details>
<h2>Compara tus opciones</h2>
${linkList(decisionLinksEs.slice(2))}
${exploreEs()}
${closingEs(contact)}`,
  },
  {
   path: spanishCrmComparison,
   englishPath: crmComparisonPath,
   title: 'CRM para talleres vs hojas de cálculo y CRM genéricos | MerkadAgency',
   description: 'Compara un CRM para talleres con hojas de cálculo y CRM genéricos para solicitudes, etapas de venta, facturas, reseñas y correos desde tu dominio.',
   heading: 'CRM para talleres vs hojas de cálculo y CRM genéricos.',
   body: `
<p class="intro">Compara tres formas de llevar el control de las solicitudes de cotización: una hoja de cálculo, un CRM genérico o el CRM de MerkadAgency, diseñado solo para talleres de rotulación, PPF, polarizado, recubrimiento cerámico y detallado.</p>
${contact}
<h2>Para quién es esta comparación</h2>
${list([
 'Dueños de talleres que reciben solicitudes de cotización desde su sitio web y quieren tenerlas en un solo lugar con contactos, cotizaciones y seguimiento.',
 'Equipos donde más de una persona revisa las solicitudes y necesita saber cuáles siguen pendientes.',
 'Talleres que quieren enviar correos de seguimiento y novedades desde su propio dominio verificado.',
])}
<h2>Para quién no es</h2>
${list([
 'Negocios que no son talleres de rotulación, PPF, polarizado, recubrimiento cerámico o detallado. Si solo necesitas un sitio web, consulta el <a href="/services/website-development" hreflang="en">servicio de desarrollo web (en inglés)</a>.',
 'Talleres que solo necesitan una lista de nombres y teléfonos. Para eso puede bastar una hoja de cálculo.',
])}
<h2>¿Qué necesita registrar un taller?</h2>
<p>Las cotizaciones dependen de los detalles: el año, la marca y el modelo del vehículo, el servicio solicitado y las zonas que se van a trabajar. Cada especialidad agrega sus propias notas, como las piezas que se van a proteger con PPF, las ventanas y la película en el polarizado, el estado de la pintura en el recubrimiento cerámico y el estado del interior en el detallado.</p>
<h2>¿Cómo se comparan las opciones?</h2>
<p>Las hojas de cálculo y los CRM genéricos se pueden configurar de muchas formas, así que lo que cubren depende del producto y de tu configuración.</p>
${comparisonTable('crm-comparison-caption', 'Compara formas de dar seguimiento a las cotizaciones', ['Lo que necesita tu taller', 'Hoja de cálculo', 'CRM genérico', 'CRM de MerkadAgency'], [
 ['Las solicitudes del sitio web llegan a un solo lugar', 'Depende de la configuración', 'Depende', 'Sí'],
 ['Etapas de venta: nuevas, cotizadas y pendientes', 'Depende de la configuración', 'Depende', 'Sí'],
 ['Cotizaciones y facturas', 'Depende de la configuración', 'Depende', 'Sí'],
 ['Solicitudes de reseñas al terminar el trabajo', 'Depende de la configuración', 'Depende', 'Sí'],
 ['Campañas de correo desde tu dominio verificado', 'Depende de la configuración', 'Depende', 'Sí, con la cuenta de Resend de tu taller'],
 ['Llamadas con un clic desde la ficha del cliente', 'Depende de la configuración', 'Depende', 'Sí'],
 ['Permisos del equipo y marca del taller', 'Depende de la configuración', 'Depende', 'Sí'],
 ['Diseñado solo para talleres de rotulación, PPF, polarizado, recubrimiento cerámico y detallado', 'Depende', 'Depende', 'Sí'],
 ['Usado en Phantom Wraps, nuestro propio taller en Austin', 'Depende', 'Depende', 'Sí'],
 ['Recepcionista con IA y llamadas promocionales con el consentimiento del cliente', 'Depende', 'Depende', 'Próximamente'],
])}
<h2>Preguntas antes de elegir</h2>
${list([
 '¿A dónde llegan las solicitudes del sitio web y quién las ve primero?',
 '¿Cómo sabe el equipo qué cotizaciones necesitan seguimiento?',
 '¿Dónde se preparan las cotizaciones y las facturas?',
 '¿Desde qué dominio y cuenta se envían los correos de seguimiento?',
 '¿Cada persona del equipo puede tener su propio acceso y permisos?',
])}
<h2>¿Cuánto cuesta el CRM de MerkadAgency?</h2>
<p>${crmPriceEs} Si también quieres delegar el marketing, puedes trabajar con el mismo equipo; ese alcance se acuerda por escrito. Consulta los <a href="${spanishPricing}">precios</a>.</p>
${exploreEs()}
${faq([
 ['¿Qué incluye el CRM de MerkadAgency?', 'Solicitudes web y contactos, etapas de venta, cotizaciones y facturas, solicitudes de reseñas, campañas de correo, llamadas con un clic y acceso del equipo.'],
 ['¿Desde qué cuenta se envían los correos del CRM?', 'Conecta la cuenta de Resend de tu taller y envía los mensajes desde tu dominio verificado.'],
 ['¿La recepcionista con IA ya está disponible?', 'Todavía no. La recepcionista con IA y las llamadas promocionales con el consentimiento del cliente están marcadas como próximamente.'],
])}
${closingEs(contact)}`,
  },
  {
   path: spanishPartnerComparison,
   englishPath: partnerComparisonPath,
   title: 'Marketing gestionado vs software para talleres vs agencia típica | MerkadAgency',
   description: 'Compara un solo equipo para anuncios, Perfil de Empresa de Google, reseñas, seguimiento y CRM con el software para talleres y una agencia típica.',
   heading: '¿Marketing gestionado, software para talleres o una agencia típica?',
   body: `
<p class="intro">Compara trabajar con un solo equipo para el marketing y el CRM contra usar software para talleres por tu cuenta o contratar una agencia típica.</p>
${contact}
<h2>Para quién es esta comparación</h2>
${list([
 'Dueños de talleres que quieren que el mismo equipo que les da el CRM gestione sus anuncios, su Perfil de Empresa de Google, sus reseñas y el seguimiento de clientes.',
 'Dueños que prefieren trabajar con un solo equipo en lugar de coordinar varias herramientas y una agencia.',
 'Talleres que atienden a clientes en inglés y en español.',
])}
<h2>Para quién no es</h2>
${list([
 `Talleres que solo quieren software. El CRM se puede contratar por separado: ${crmPriceEs.charAt(0).toLowerCase() + crmPriceEs.slice(1)}`,
 `Talleres que solo necesitan un sitio web. ${websitePriceEs} Conoce el <a href="${spanishMarketing}">servicio de marketing</a>.`,
 'Negocios que no son talleres de rotulación, PPF, polarizado, recubrimiento cerámico o detallado.',
])}
<h2>¿Qué significa cada opción?</h2>
${list([
 '<strong>Software para talleres.</strong> Una herramienta que usa tu equipo. Lo que cubre depende del producto, y tu equipo sigue haciendo el trabajo de marketing y seguimiento.',
 '<strong>Agencia típica.</strong> Lo que incluye depende de cada agencia. Pregunta si gestiona anuncios, tu Perfil de Empresa de Google, reseñas y seguimiento, y si incluye un CRM.',
 '<strong>MerkadAgency.</strong> Un solo equipo para anuncios, tu Perfil de Empresa de Google, reseñas y seguimiento, con el CRM incluido. El alcance y el precio se acuerdan por escrito.',
])}
${valueComparison('es')}
<h2>Preguntas para cualquier opción</h2>
${list([
 '¿Quién gestiona los anuncios y quién los aprueba?',
 '¿Quién mantiene los datos del Perfil de Empresa de Google iguales a los de tu sitio web?',
 '¿Quién pide reseñas a los clientes al terminar un trabajo?',
 '¿Quién da seguimiento a las cotizaciones y dónde queda registrado?',
 '¿Qué trabajo se acuerda por escrito y qué queda excluido?',
])}
${exploreEs()}
${faq([
 ['¿El CRM está incluido con el marketing gestionado?', 'Sí. Cuando MerkadAgency gestiona tu marketing, el CRM está incluido. El alcance del marketing gestionado se acuerda por escrito.'],
 ['¿Cuánto cuesta el marketing gestionado?', 'Su alcance y precio se acuerdan por escrito y no se publican en este sitio. Por separado, la licencia del CRM tiene un costo inicial de $1,500 más $800 al mes.'],
 ['¿Qué funciones todavía no están disponibles?', 'La recepcionista con IA y las llamadas promocionales con el consentimiento del cliente están marcadas como próximamente.'],
])}
${closingEs(contact)}`,
  },
  {
   path: spanishAgencyAlternatives,
   englishPath: agencyAlternativesPath,
   title: 'Alternativas a una agencia de marketing general para talleres | MerkadAgency',
   description: 'Opciones para talleres automotrices además de una agencia de marketing general: hacerlo por tu cuenta, empezar con un sitio web, usar un CRM o trabajar con un solo equipo.',
   heading: 'Alternativas a una agencia de marketing general para tu taller.',
   body: `
<p class="intro">Una agencia de marketing general es una opción. También puedes llevar el marketing por tu cuenta, empezar con un sitio web, contratar un CRM y dar seguimiento tú mismo, o trabajar con un solo equipo enfocado en talleres de rotulación, PPF, polarizado, recubrimiento cerámico y detallado.</p>
${contact}
<h2>Para quién es esta guía</h2>
${list([
 'Dueños de talleres que están decidiendo cómo aparecer en búsquedas locales y dar seguimiento a sus cotizaciones.',
 'Talleres que quieren comparar opciones antes de hablar con cualquier proveedor.',
])}
<h2>Para quién no es</h2>
${list([
 'Negocios que no son talleres de rotulación, PPF, polarizado, recubrimiento cerámico o detallado y buscan el marketing o el CRM. Camilo también recibe consultas de sitios web de otros negocios en el <a href="/services/website-development" hreflang="en">servicio de desarrollo web (en inglés)</a>.',
 'Quien busque una posición garantizada en buscadores o un volumen garantizado de solicitudes. MerkadAgency no promete ninguno de los dos.',
])}
<h2>Cuatro opciones para comparar</h2>
<ol>
<li><strong>Llevar el marketing por tu cuenta.</strong> Publica tus servicios, horarios y zona de atención, y mantén esos datos al día en tu sitio y en el Perfil de Empresa de Google. Muestra fotos autorizadas y responde en tu sitio las preguntas comunes de tus clientes.</li>
<li><strong>Empezar con un sitio web.</strong> ${websitePriceEs} El acuerdo por escrito define las páginas, los contenidos y las funciones incluidas.</li>
<li><strong>Contratar el CRM y dar seguimiento tú mismo.</strong> ${crmPriceEs} Tu equipo gestiona solicitudes web, cotizaciones, facturas, solicitudes de reseñas y campañas de correo en un solo lugar.</li>
<li><strong>Trabajar con un solo equipo enfocado en talleres.</strong> MerkadAgency puede gestionar anuncios, tu Perfil de Empresa de Google, reseñas y seguimiento, con el CRM incluido. El alcance y el precio se acuerdan por escrito.</li>
</ol>
<p>Compara las dos últimas opciones en detalle: <a href="${spanishCrmComparison}">CRM para talleres vs hojas de cálculo y CRM genéricos</a> y <a href="${spanishPartnerComparison}">marketing gestionado vs software para talleres vs agencia típica</a>.</p>
<h2>Qué preguntarle a una agencia general</h2>
${list([
 '¿Mostrará fotos autorizadas organizadas por los servicios que ofrece tu taller?',
 '¿Sabe qué datos del vehículo y de las zonas a trabajar necesita tu equipo para cotizar?',
 '¿Quién revisa las solicitudes y da seguimiento después de enviar una cotización?',
 '¿Trabaja en español si tus clientes lo necesitan?',
 '¿Qué se acuerda por escrito y promete posiciones en buscadores o volúmenes de solicitudes?',
])}
${exploreEs()}
${faq([
 ['¿Necesito una agencia para hacer marketing de mi taller?', 'No. Puedes llevar tu sitio web, tu Perfil de Empresa de Google y el seguimiento de cotizaciones por tu cuenta. Las opciones de esta página muestran dónde puede ayudarte MerkadAgency si lo necesitas.'],
 ['¿MerkadAgency trabaja solo con talleres automotrices?', 'El marketing y el CRM están diseñados para talleres de rotulación, PPF, polarizado, recubrimiento cerámico y detallado. Camilo también recibe consultas de sitios web de otros negocios.'],
 ['¿MerkadAgency garantiza posiciones o solicitudes?', 'No. MerkadAgency no promete una fecha de entrega, una posición en buscadores, un volumen de solicitudes ni un resultado de ventas.'],
])}
${closingEs(contact)}`,
  },
 ].map(page => ({ ...page, lang: 'es' }));
}
