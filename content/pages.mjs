// One entry per parent question. Each becomes its own page at /slug/.
// Cite a source with [[id]] (ids are in sources.mjs). Keep answers short and direct.
// Style rule: no em dashes anywhere in the copy. The build fails if it finds one.
//
// Fields:
//   slug        URL path
//   nav         short label used in lists
//   question    the H1 and the page title, in the words parents use
//   description meta description (under about 155 characters)
//   answer      the direct answer shown first (HTML, may cite)
//   body        the rest of the page (HTML, may cite)
//   faqs        extra questions and answers, shown on the page and in FAQ schema
//   related     slugs of related pages

export default [
  {
    slug: "daycare-waitlists-boise",
    nav: "Waitlists",
    question: "How long are daycare waitlists in Boise, and how early should I start?",
    description:
      "Boise-area daycare waitlists can run a year or more for infants. When to start, how lists really work, and what to ask before you join one.",
    answer: `<p>Plan on months, and for infants often a year or more. Treasure Valley families have described year-long waitlists, and waits of one to two years when trying to return to work [[kivi]]. No agency publishes current Boise wait times, so start as soon as you know your due date or start date, and join several lists at once.</p>`,
    body: `
<h2>Why the waits are so long</h2>
<p>Idaho has about 31% less child care than potential need [[ffyf]]. In 2023 the state lost 86 centers and more than 1,300 spots, and nearly 300 of those spots were in Ada, Boise, Elmore and Valley counties [[statesman]]. Staffing is a big part of it: 91% of Idaho facilities named staffing as their top challenge in a 2022 survey cited by local news [[kivi]].</p>

<h2>Lists are often not first come, first served</h2>
<p>Many programs offer spots by priority. Boise State's Children's Center, for example, offers spots to children of its own staff first, then to siblings of enrolled children, then by lottery among Boise State students, faculty and staff [[bsu]]. Ask every provider how they decide.</p>

<h2>What to ask before you join a list</h2>
<ul class="check">
<li>Is there a fee or deposit to join, and is it refundable? Boise's task force found that getting a spot often means several waitlists and deposits [[taskforce]].</li>
<li>How do you decide who gets offered a spot?</li>
<li>How much notice will I get before a start date? Boise State gives about a month [[bsu]].</li>
<li>How often should I check in to stay active on the list?</li>
<li>Do you have separate lists for infants, toddlers and preschool?</li>
</ul>

<h2>Keep a backup</h2>
<p>Confirmed spots can fall through. One Garden City family was told weeks before their February start date that a staffing shortage meant their four-month-old could not start [[kivi]]. See <a href="/daycare-spot-fell-through/">what to do if your spot falls through</a>.</p>`,
    faqs: [
      {
        q: "When should I get on a daycare waitlist in Boise?",
        a: "As early as you can, ideally as soon as you know your due date or start date. Local families have described year-long waits for infant care [[kivi]].",
      },
      {
        q: "Do Boise daycares charge to join a waitlist?",
        a: "Some do. Boise's child care task force found that getting a spot often involves several waitlists and deposits [[taskforce]]. Ask whether the fee is refundable before you pay.",
      },
      {
        q: "Do daycare waitlists go in the order you signed up?",
        a: "Not always. Some programs give priority to staff children and siblings, and some use a lottery, as Boise State's Children's Center does [[bsu]].",
      },
    ],
    related: ["find-child-care-openings-boise", "daycare-spot-fell-through", "boise-child-care-shortage"],
  },

  {
    slug: "find-child-care-openings-boise",
    nav: "Finding openings",
    question: "Where can I find child care openings in Boise?",
    description:
      "Where Boise parents can find open child care spots: 2-1-1 referrals, IdahoSTARS search, inspection records, employer and school programs, and district preschool.",
    answer: `<p>Start by dialing 2-1-1 to reach an IdahoSTARS referral specialist, then search the provider database on IdahoSTARS.org and check inspection results on IdahoChildCareCheck.org [[dhwfind]]. Also ask your employer or college, and your school district about preschool. No public list of open spots exists that we could find.</p>`,
    body: `
<h2>Step by step</h2>
<ol class="steps">
<li><strong>Dial 2-1-1.</strong> You reach a local IdahoSTARS resource specialist who helps with your child care search. The alternate number is 1-800-926-2588 [[stars]].</li>
<li><strong>Search IdahoSTARS.</strong> The parent page at idahostars.org has a provider search [[stars]].</li>
<li><strong>Check inspection records.</strong> IdahoChildCareCheck.org shows health and safety inspection results for providers [[dhwfind]]. We could not confirm whether it lists unlicensed homes.</li>
<li><strong>Ask your employer, college or hospital.</strong> Some programs only take their own people. Boise State's Children's Center takes Boise State faculty, staff and students from its waitlist [[bsu]].</li>
<li><strong>Ask your school district about preschool.</strong> At least 14 Idaho districts offer some form of preschool open to all children, and Idaho has no state-funded preschool program [[ednews]].</li>
<li><strong>Ask small home providers directly.</strong> In Idaho a home caring for six or fewer children needs no license [[dhwprov]], so many will not show up in licensed listings. See <a href="/home-daycare-checklist/">what to check at a home daycare</a>.</li>
</ol>

<h2>Why there is no list of open spots</h2>
<p>In June 2025 the City of Boise had licensed about 200 child care facilities, and its centers could hold about 2,300 children, but the city did not track enrollment or open spots [[statesman]]. Since July 1, 2025, the state handles all licensing [[boise]].</p>

<h2>Evenings, nights and weekends</h2>
<p>Care outside business hours is hard to find. Boise's task force found that about 81% of child care is offered only on weekdays during business hours [[taskforce]]. Ask a 2-1-1 specialist for providers with extended hours, and ask home providers, who set their own schedules.</p>`,
    faqs: [
      {
        q: "Is there a list of Boise daycares with open spots?",
        a: "Not that we could find. The City of Boise did not track open spots [[statesman]]. Dialing 2-1-1 for an IdahoSTARS referral is the closest option [[stars]].",
      },
      {
        q: "How do I look up a daycare's inspection record in Idaho?",
        a: "Search the provider on IdahoChildCareCheck.org, which shows health and safety inspection results [[dhwfind]].",
      },
      {
        q: "Can I find evening or weekend child care in Boise?",
        a: "It is limited. About 81% of child care is offered only on weekday business hours, according to Boise's task force [[taskforce]]. Ask 2-1-1 and home providers about extended hours.",
      },
    ],
    related: ["daycare-waitlists-boise", "home-daycare-checklist", "daycare-cost-boise"],
  },

  {
    slug: "daycare-cost-boise",
    nav: "Costs",
    question: "How much does daycare cost in Boise?",
    description:
      "Boise daycare costs by age and care type: infant care about $1,020 to $1,100 a month at a center and $750 to $850 at a home, with dated sources.",
    answer: `<p>Full-time infant care at a Boise center ran about $1,020 to $1,100 a month in 2025, and about $750 to $850 at a home daycare [[wonder]]. Toddler care ran about $865 to $950 a month and preschool about $800 to $900 [[wonder]].</p>`,
    body: `
<h2>Boise monthly prices, full time</h2>
<div class="bars">
<div class="bar"><span>Infant, center</span><div class="track"><div class="fill" style="width:100%">$1,020 to $1,100</div></div></div>
<div class="bar"><span>Infant, home</span><div class="track"><div class="fill alt" style="width:77%">$750 to $850</div></div></div>
<div class="bar"><span>Toddler</span><div class="track"><div class="fill" style="width:86%">$865 to $950</div></div></div>
<div class="bar"><span>Preschool</span><div class="track"><div class="fill" style="width:82%">$800 to $900</div></div></div>
</div>
<p class="note">These are what families paid in 2025, from a January 2026 guide [[wonder]]. The guide gave no Boise home-care price for toddlers or preschoolers, so none is shown.</p>

<h2>Statewide averages</h2>
<p>Across Idaho, center care averaged $10,887 a year (about $907 a month) and home-based care $7,809 a year (about $651 a month) [[ffyf]]. Statewide, home-based care typically costs 15% to 25% less than a center [[wonder]].</p>

<h2>Ways to lower the cost</h2>
<ul>
<li><strong>State help:</strong> the <a href="/idaho-child-care-program/">Idaho Child Care Program</a> helps lower-income working families pay for care.</li>
<li><strong>Pre-tax money:</strong> if your employer offers a dependent care FSA, the yearly limit rose to $7,500 in 2026, or $3,750 if married filing separately [[shrm]].</li>
<li><strong>Ask about fees:</strong> get the full monthly rate in writing, plus registration fees, deposits, and whether you pay during vacations and sick days.</li>
</ul>`,
    faqs: [
      {
        q: "How much is infant daycare in Boise per month?",
        a: "About $1,020 to $1,100 a month at a center and $750 to $850 at a home daycare, based on 2025 prices [[wonder]].",
      },
      {
        q: "Is home daycare cheaper than a center in Boise?",
        a: "Usually. Boise home-based infant care ran about $150 to $250 a month less than center care in 2025 [[wonder]].",
      },
      {
        q: "Can I pay for daycare with pre-tax money?",
        a: "Yes, through a dependent care FSA if your employer offers one. The 2026 limit is $7,500 a year, or $3,750 if married filing separately [[shrm]].",
      },
    ],
    related: ["idaho-child-care-program", "home-daycare-checklist", "daycare-waitlists-boise"],
  },

  {
    slug: "does-home-daycare-need-license-idaho",
    nav: "Home daycare rules",
    question: "Does a home daycare need a license in Idaho?",
    description:
      "Idaho home daycares with six or fewer children need no license. Homes with 7 to 12 and centers with 13 or more do. What the law says, and who licenses now.",
    answer: `<p>Not if it cares for six or fewer children. A group daycare with 7 to 12 children, or a center with 13 or more, needs a state license from the Idaho Department of Health and Welfare [[dhwprov]] [[code1102]]. A home caring for 4 to 6 children needs no license but must have a criminal history check, kept on site [[code1114]].</p>`,
    body: `
<h2>The four tiers</h2>
<div class="tiers">
<div class="tier"><b>1 to 3</b><span>children in a home</span><p>No license required.</p></div>
<div class="tier"><b>4 to 6</b><span>children in a home</span><p>No license required. A criminal history check is required and must be available on the premises [[code1114]].</p></div>
<div class="tier lic"><b>7 to 12</b><span>group daycare</span><p>State license required [[code1102]] [[dhwprov]].</p></div>
<div class="tier lic"><b>13 or more</b><span>daycare center</span><p>State license required [[code1102]] [[dhwprov]].</p></div>
</div>
<p>A home with fewer than seven children can choose to meet the state's standards and receive a basic daycare license [[code1114]]. Care for relatives within the second degree, such as grandchildren, nieces, nephews and cousins, needs no license [[dhwprov]].</p>

<h2>Who licenses now</h2>
<p>Since July 1, 2025, the Idaho Department of Health and Welfare processes all child care license applications. Boise stopped issuing its own licenses on June 30, 2025, and extended city licenses that were due to expire later in 2025 to December 31, 2025, so providers could move to state licenses [[boise]]. A 2025 law also bars cities and counties from setting child care rules stricter than the state's [[capsun]].</p>

<h2>What this means for you</h2>
<p>Most small home daycares in Boise are legal without a license, which also means no state inspector has necessarily been there. Use the <a href="/home-daycare-checklist/">home daycare checklist</a> before you choose one.</p>`,
    faqs: [
      {
        q: "How many kids can you watch without a license in Idaho?",
        a: "Up to six. Idaho requires a license when a provider cares for seven or more children for pay [[dhwprov]]. Homes with four to six children still need a criminal history check [[code1114]].",
      },
      {
        q: "Is an unlicensed home daycare legal in Idaho?",
        a: "Yes, if it cares for six or fewer children [[dhwprov]].",
      },
      {
        q: "Does the City of Boise still license daycares?",
        a: "No. Boise stopped issuing child care licenses after June 30, 2025, and the Idaho Department of Health and Welfare took over on July 1, 2025 [[boise]].",
      },
    ],
    related: ["home-daycare-checklist", "idaho-child-care-law-2025", "find-child-care-openings-boise"],
  },

  {
    slug: "home-daycare-checklist",
    nav: "Home daycare checklist",
    question: "What should I check before choosing a home daycare?",
    description:
      "A checklist for Boise parents choosing an in-home daycare: licenses, background checks, inspection records, ratios, backup care, and what to get in writing.",
    answer: `<p>Count the children, then ask for the state license if there are 7 or more, or the criminal history check if there are 4 to 6 [[code1114]] [[dhwprov]]. Look the provider up on IdahoChildCareCheck.org [[dhwfind]], and get rates, hours, sick-day rules and backup plans in writing.</p>`,
    body: `
<h2>The checklist</h2>
<ul class="check">
<li>Count the children in care. With 7 or more, ask to see the state license [[dhwprov]].</li>
<li>With 4 to 6, ask to see the criminal history check. State law says it must be available on the premises [[code1114]].</li>
<li>Look up inspection results on IdahoChildCareCheck.org [[dhwfind]].</li>
<li>Ask who else lives in or visits the home during care hours.</li>
<li>Ask whether the provider has current CPR and first aid training. We could not confirm a state rule requiring it for unlicensed homes.</li>
<li>Ask what happens when the provider is sick or on vacation, and whether you pay for those days.</li>
<li>Get the rate, hours, deposit, notice period and sick-child policy in writing.</li>
<li>Visit during care hours, and drop in unannounced after you enroll.</li>
</ul>

<h2>How many young children one adult can watch</h2>
<p>Idaho's ratio rule for child care facilities uses points, with a cap of 12 points per staff member. Each child under 2 counts as 2 points, so one adult can have at most 6 children under 2. Children aged 2 to 3 count 1.33 points, 3 to 5 count 0.923, and 5 to 13 count 0.48 [[capsun]].</p>

<h2>Your rights as a parent</h2>
<p>The Idaho Department of Health and Welfare lists your right to choose your child's caregiver and hours, to see your child at any time during care, and to talk with caregivers during operating hours [[dhwfind]]. To raise a concern about a provider, dial 2-1-1 [[dhwfind]].</p>`,
    faqs: [
      {
        q: "How many babies can one caregiver watch in Idaho?",
        a: "Under Idaho's facility ratio rule, each child under 2 counts as 2 points with a 12 point cap per staff member, so at most 6 children under 2 per adult [[capsun]].",
      },
      {
        q: "Do Idaho home daycare providers need a background check?",
        a: "A home caring for four or more children must have a criminal history check available on the premises, even without a license [[code1114]].",
      },
      {
        q: "Where do I report a concern about a daycare in Idaho?",
        a: "Dial 2-1-1 to speak with an IdahoSTARS referral specialist, who can also take a complaint [[dhwfind]].",
      },
    ],
    related: ["does-home-daycare-need-license-idaho", "find-child-care-openings-boise", "daycare-cost-boise"],
  },

  {
    slug: "idaho-child-care-program",
    nav: "Help paying",
    question: "Who qualifies for the Idaho Child Care Program?",
    description:
      "Idaho Child Care Program (ICCP) income limits, who qualifies, how to apply, and what changed after the 2024 enrollment pause. Dated sources from Idaho DHW.",
    answer: `<p>Families with children under 13 (or older with a disability) whose parents work, attend school or job training, or take part in TAFI, and whose gross income is under the limit [[iccp]]. For a family of four the limit is $3,483 a month, effective October 2025 [[iccpapply]]. Online classes do not count, and most families still pay a copay [[iccp]].</p>`,
    body: `
<h2>Monthly income limits</h2>
<div class="scroll"><table>
<thead><tr><th>People in household</th><th>Maximum gross monthly income</th></tr></thead>
<tbody>
<tr><td>2</td><td>$2,292</td></tr><tr><td>3</td><td>$2,888</td></tr><tr><td>4</td><td>$3,483</td></tr><tr><td>5</td><td>$4,079</td></tr><tr><td>6</td><td>$4,675</td></tr><tr><td>7</td><td>$5,271</td></tr><tr><td>8</td><td>$5,867</td></tr>
</tbody></table></div>
<p class="note">Limits effective October 2025 [[iccpapply]]. Check the current figures with Idaho DHW before you apply.</p>

<h2>How to apply</h2>
<ul>
<li>Call 877-456-1233 (toll free) for an interview, or visit your nearest DHW field office.</li>
<li>Or download the application and email it to MyBenefits@dhw.idaho.gov, fax it to 866-434-8278, or mail it to Self Reliance Programs, P.O. Box 83720, Boise, ID 83720-0026.</li>
<li>Have ready: ID, household income, and your current monthly child care costs.</li>
</ul>
<p class="src">Source: [[iccpapply]]</p>

<h2>What you pay</h2>
<p>The state's payment depends on your hours of work or school, your income, and a state rate that varies by your child's age, the type of care and where the provider is. Most parents pay a copay to the provider, plus any amount above the program's limit [[iccp]].</p>

<h2>What changed in 2024 and 2025</h2>
<p>The state paused new sign-ups in August 2024 and reopened on January 13, 2025, with the income limit cut to 130% of the federal poverty level. It said a waitlist could follow, though priority groups would not be held on it [[dhwnews]]. Enrollment fell from 7,600 children in August 2024 to 4,779 by spring 2026 [[ednews]]. We could not confirm whether a waitlist is in place today, so ask when you call.</p>`,
    faqs: [
      {
        q: "Is the Idaho Child Care Program taking new families?",
        a: "It reopened to new applicants on January 13, 2025, after a pause [[dhwnews]]. We could not confirm whether a waitlist is in place now, so call 877-456-1233 to ask [[iccpapply]].",
      },
      {
        q: "What is the income limit for Idaho child care assistance for a family of four?",
        a: "$3,483 in gross income a month, under limits effective October 2025 [[iccpapply]].",
      },
      {
        q: "Does online school count for the Idaho Child Care Program?",
        a: "No. School or undergraduate study counts, but online classes are not accepted [[iccp]].",
      },
    ],
    related: ["daycare-cost-boise", "find-child-care-openings-boise", "daycare-waitlists-boise"],
  },

  {
    slug: "idaho-child-care-law-2025",
    nav: "2025 law changes",
    summary: "The state took over all licensing, cities lost stricter rules, and ratios changed for children over 2.",
    question: "What changed in Idaho child care rules in 2025?",
    description:
      "Idaho's 2025 child care law moved all licensing to the state, barred stricter city rules, and changed staff ratios for children over 2. What it means for parents.",
    answer: `<p>Three things. Since July 1, 2025, the Idaho Department of Health and Welfare handles all child care licensing [[boise]]. Cities and counties can no longer set rules stricter than the state's. And staff ratios now count most children over 2 for fewer points, so each adult can care for slightly more older children, while infant counts did not change [[capsun]].</p>`,
    body: `
<h2>The law</h2>
<p>House Bill 243 passed the Legislature 80 to 17, and Gov. Brad Little signed it on March 27, 2025 [[capsun]].</p>

<h2>Ratios before and after</h2>
<div class="scroll"><table>
<thead><tr><th>Child's age</th><th>Points before</th><th>Points after</th></tr></thead>
<tbody>
<tr><td>Under 2</td><td>2</td><td>2</td></tr>
<tr><td>2 to under 3</td><td>1.5</td><td>1.33</td></tr>
<tr><td>3 to under 5</td><td>1</td><td>0.923</td></tr>
<tr><td>5 to under 13</td><td>0.5</td><td>0.48</td></tr>
</tbody></table></div>
<p class="note">Each staff member is capped at 12 points [[capsun]].</p>

<h2>What changed in Boise</h2>
<p>Boise stopped issuing child care licenses after June 30, 2025, and city-licensed facilities had to apply for a state license [[boise]]. The mayor said the city also had to end programs such as a property tax rebate for providers [[statesman]].</p>`,
    faqs: [
      {
        q: "Did Idaho change infant ratios in 2025?",
        a: "No. A child under 2 still counts as 2 points against a 12 point cap per staff member [[capsun]].",
      },
      {
        q: "Who licenses child care in Boise now?",
        a: "The Idaho Department of Health and Welfare, since July 1, 2025 [[boise]].",
      },
    ],
    related: ["does-home-daycare-need-license-idaho", "home-daycare-checklist", "boise-child-care-shortage"],
  },

  {
    slug: "boise-child-care-shortage",
    nav: "Where the shortages are",
    question: "How bad is the child care shortage around Boise, and where is it worst?",
    description:
      "Idaho child care shortage figures: a 31% supply gap, 83% of young children in licensed care deserts, and 2023 closures in the Boise area. With caveats and dates.",
    answer: `<p>Idaho has about 31% less child care than potential need [[ffyf]], and 83% of its young children live in a licensed child care desert, the third highest share in the country [[cap]]. We could not find public supply data by ZIP code, so we cannot say which Boise neighborhoods are worst.</p>`,
    body: `
<div class="big">
<div><b>83%</b><p>of Idaho's young children live in a licensed child care desert, behind only Alaska and Hawaii [[cap]] [[axios]].</p></div>
<div><b>31%</b><p>gap between Idaho's child care supply and potential need [[ffyf]].</p></div>
<div><b>86</b><p>centers and more than 1,300 spots lost statewide in 2023 [[statesman]].</p></div>
</div>

<h2>Read the 83% with care</h2>
<p>The report counts only licensed care. Because Idaho does not license small homes, many providers are missing from the data, and the authors warn Idaho may look worse than it is [[cap]]. The figure uses 2025 data [[cap]].</p>

<h2>What we know about the Boise area</h2>
<ul>
<li>Nearly 300 of the spots lost in 2023 were in Ada, Boise, Elmore and Valley counties. Boise County is the county north of the city, not the city itself [[statesman]].</li>
<li>In June 2025 the City of Boise had licensed about 200 facilities, and its centers could hold about 2,300 children [[statesman]].</li>
<li>State grants in 2024 funded 20 projects that created 1,928 seats statewide [[kivi24]].</li>
</ul>

<h2>ZIP code data</h2>
<p>We looked for public child care supply data by ZIP code for Ada and Canyon counties and did not find any. If an agency publishes it, we will add it here with its date.</p>`,
    faqs: [
      {
        q: "Which Boise ZIP codes have the least child care?",
        a: "We could not find public supply data by ZIP code for the Boise area, so we do not name any.",
      },
      {
        q: "Is Idaho a child care desert?",
        a: "By one measure, yes: 83% of Idaho's young children live in a licensed child care desert. The report notes Idaho may look worse than it is because small homes are not licensed [[cap]].",
      },
    ],
    related: ["daycare-waitlists-boise", "find-child-care-openings-boise", "idaho-child-care-law-2025"],
  },

  {
    slug: "daycare-spot-fell-through",
    nav: "Lost spot",
    question: "What can I do if my daycare spot falls through?",
    description:
      "If a Boise daycare spot is cancelled before your start date: who to call first, how to use your waitlists, and what to ask about deposits.",
    answer: `<p>Dial 2-1-1 the same day for a referral [[stars]], tell every waitlist you are on that you can start now, and ask small home providers, who may not appear in licensed listings. It happens: staffing shortages have cancelled confirmed infant spots in the Treasure Valley [[kivi]].</p>`,
    body: `
<h2>First steps</h2>
<ol class="steps">
<li><strong>Dial 2-1-1.</strong> An IdahoSTARS specialist can help with your search [[stars]].</li>
<li><strong>Contact every list you are on.</strong> Say your date is flexible and you can start right away.</li>
<li><strong>Ask about the deposit.</strong> Ask the provider in writing whether your deposit will be returned.</li>
<li><strong>Look at home providers.</strong> Use the <a href="/home-daycare-checklist/">home daycare checklist</a> before you commit.</li>
<li><strong>Talk to your employer.</strong> Ask whether a later start, remote days or other short-term help is possible.</li>
</ol>`,
    faqs: [
      {
        q: "Do I get my daycare deposit back if the spot is cancelled?",
        a: "It depends on your agreement with the provider. Ask in writing, and read the deposit terms before you pay one.",
      },
    ],
    related: ["daycare-waitlists-boise", "find-child-care-openings-boise", "home-daycare-checklist"],
  },
];
