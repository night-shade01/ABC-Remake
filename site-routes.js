(function () {
  "use strict";

  const sitemapGroups = {
    pages: [
      "/", "/cart/", "/checkout/", "/my-account/", "/page/", "/volunteer-end-of-program-survey/", "/volunteer-application/", "/gallery/", "/our-story/", "/field-trips-and-activities/", "/page-2/", "/page-with-left-sidebar/", "/page-with-right-sidebar/", "/contact-2/", "/typography/", "/contact-3/", "/youth-development-center/", "/annual-gala/", "/sample-page-2/", "/wishlist/", "/cleenhearts-shop/", "/cleenhearts-checkout/", "/my-account-2/", "/donor-dashboard-2/", "/donation-confirmation/", "/donation-failed/", "/news-grid-right-sidebar/", "/news-grid-left-sidebar/", "/news-carousel-02/", "/news-carousel-03/", "/pricing-tables-carousel/", "/donations-carousel-02/", "/donation-details/", "/products-carousel/", "/login/", "/donate-today-2/", "/donate-now/", "/register/", "/confirmations/", "/our-team/", "/contact/", "/skilled-trades-program/", "/powers-capstone-application/", "/pos-test-adolescent-13-18-2024/", "/pos-child-8-12/", "/elementor-1132/", "/tutoring-request/", "/2024-tutoring-application/", "/tutoring-youth-application/", "/applications-forms/", "/youth-application/", "/volunteer/", "/home/", "/donate-now-right-sidebar/", "/volunteer-details/", "/home-two/", "/become-a-volunteer/", "/home-three/", "/gallery-3/", "/gallery-grid/", "/our-volunteer/", "/our-experts-carousel/", "/pricing-tables/", "/gallery-carousel/", "/donations-grid/", "/donations-list/", "/donations-carousel-01/", "/events-carousel-01/", "/events-carousel-02/", "/event-details-left-sidebar/", "/onepage-home-one/", "/onepage-home-three/", "/home-dark/", "/home-rtl/", "/home-boxed/", "/home-four/", "/home-five/", "/test/", "/onepage-home-five/", "/donation-confirmation-2/", "/donation-failed-2/", "/donor-dashboard-3/", "/elementor-5328/", "/campaign/", "/skilledtrades-cart/", "/1127-2/", "/summer/", "/volunteer-2/", "/job-shadowing-opportunities/", "/building-fundraiser-campaign/", "/jimmy-johns-stadium-field-trip/", "/job-shadowing-application/", "/donate-now-left-sidebar/", "/whats-new/", "/onepage-home-four/", "/lp-checkout/", "/lp-profile/", "/courses/", "/instructor/", "/instructors/", "/lp-become-a-teacher/", "/lp-term-conditions/", "/gallery-abc/", "/job-shadowing-expansion/", "/stem-trades/", "/skilled-trades-projects-youth/", "/culinary-arts/", "/stem-integration/", "/events-grid/", "/4545-2/", "/sponsor/", "/academic-help/", "/training-center-fundraiser/", "/donation-confirmation-3/", "/volunteer-application-2/", "/youth-training-center-abc/", "/about-us/", "/contact-us/", "/news-carousel-01/", "/2025-summer-youth-application/", "/2026-workforce-placement/", "/tutoring-volunteer/", "/tutoring-application/"
    ],
    posts: [
      "/pre-test-8-12/", "/pre-test-13-18/", "/tutoring-schedule/", "/abc-youth-2023-summer-program/", "/abc-youth-2022-summer-program/", "/abc-youth-2020-summer-2/", "/tsummer-2025-summer-program/", "/abc-youth-2021-summer-program/", "/flint-youth-program-teaches/", "/nonprofit-strategic-plan/", "/ruth-mott-foundation-youth-spotlight/", "/my-city-magazine-abc-youth-spotlight/", "/flint-beat-article-promoting-abc-youth-summer-program/", "/and-flint-genesee-news-feature/", "/contractors-needed-for-work-based-learing-program/", "/mid-michigan-now-spotlight/"
    ],
    donationForms: ["/donations/", "/donations/youth-training-center/"],
    products: ["/product/round-chair/", "/product/sofa-seat/", "/product/white-chair/", "/product/big-sofa/", "/product/long-stool/", "/product/classy-chair/", "/product/boss-sofa/", "/product/office-chair/", "/product/long-chair/", "/product/sofa-chair/"],
    categories: ["/category/news/", "/category/news/news-features/", "/category/programs/", "/category/programs/recap-videos/", "/category/test/"],
    productCategories: ["/product-category/uncategorized/"],
    authors: ["/author/admin/", "/author/editor/"],
    footers: ["/footer/footer-style-two-2/", "/footer/footer-style-three-2/", "/footer/footer-four-2/", "/footer/footer-five-2/", "/footer/footer-style-three/", "/footer/footer-style-two/", "/footer/footer-four/", "/footer/footer-five/", "/footer/footer-one/"],
    headers: ["/header/header-two-2/", "/header/header-three-2/", "/header/onepage-header-one-2/", "/header/onepage-header-two-2/", "/header/onepage-header-three-2/", "/header/header-dark-2/", "/header/header-four-2/", "/header/header-five-2/", "/header/onepage-header-four-2/", "/header/onepage-header-five-2/", "/header/header-three/", "/header/header-two/", "/header/onepage-header-three/", "/header/onepage-header-two/", "/header/onepage-header-one/", "/header/onepage-header-four/", "/header/header-five/", "/header/header-dark/", "/header/onepage-header-five/", "/header/header-common-2/", "/header/header-common/", "/header/header-one/"],
    megaMenus: ["/megamenu/home-showcase-2/", "/megamenu/home-showcase-two-2/", "/megamenu/home-showcase/", "/megamenu/home-showcase-two/"]
  };

  const pageDetails = {
    "site-map": { title: "All Pages & Sitemap Directory", category: "Explore every URL", description: "Browse the 195 routes registered in this remake, including current organization pages and legacy sitemap entries.", sections: [{ title: "About this directory", text: "The directory groups pages from the source page, post, donation, product, category, author, header, footer, and mega-menu sitemaps. Old template demos, archived applications, store items, and account routes are preserved without enabling transactions or login." }] },
    "pre-test-8-12": { title: "Pre-Test · Ages 8–12", category: "Legacy assessment", description: "An assessment route preserved from the original sitemap.", sections: [{ title: "No test data collected", text: "This static remake does not present an assessment or collect results. Contact ABC Youth for current program assessment instructions." }] },
    "pre-test-13-18": { title: "Pre-Test · Ages 13–18", category: "Legacy assessment", description: "An assessment route preserved from the original sitemap.", sections: [{ title: "No test data collected", text: "This static remake does not present an assessment or collect results. Contact ABC Youth for current program assessment instructions." }] },
    "nonprofit-strategic-plan": { title: "Nonprofit Strategic Plan", category: "Organization", description: "An archived planning page from the original ABC Youth site.", sections: [{ title: "Planning for lasting impact", text: "ABC Youth’s work connects skilled trades, STEM, life skills, and community partnerships to expanded opportunities for young people." }] },
    "contractors-needed-for-work-based-learing-program": { title: "Contractor Partners for Work-Based Learning", category: "Workforce", description: "The original page invites local contractors to help youth explore the trades.", sections: [{ title: "Partner with youth", text: "Local contractors can help by sharing career pathways, offering job-shadowing experiences, or discussing safe work-based learning opportunities." }] },
    "mid-michigan-now-spotlight": { title: "Mid-Michigan Now Spotlight", category: "News feature", description: "A media feature about the ABC Youth community.", sections: [{ title: "In the news", text: "This route preserves an external news-feature listing from the original sitemap." }] },
    "ruth-mott-foundation-youth-spotlight": { title: "Ruth Mott Foundation Youth Spotlight", category: "News feature", description: "A community spotlight featuring youth and their work.", sections: [{ title: "Community recognition", text: "The original page highlights the role of community support in helping young people grow." }] },
    "my-city-magazine-abc-youth-spotlight": { title: "My City Magazine ABC Youth Spotlight", category: "News feature", description: "An archived media spotlight about ABC Youth.", sections: [{ title: "Community story", text: "This route preserves a published feature from the source sitemap." }] },
    "flint-beat-article-promoting-abc-youth-summer-program": { title: "Flint Beat Summer Program Feature", category: "News feature", description: "An archived article promoting an ABC Youth summer program.", sections: [{ title: "Past program coverage", text: "The original media feature refers to an earlier summer program. Contact ABC Youth for current dates and enrollment." }] },
    "and-flint-genesee-news-feature": { title: "Flint & Genesee News Feature", category: "News feature", description: "An archived community-news feature from the original sitemap.", sections: [{ title: "Community recognition", text: "This route is preserved as a read-only link in the ABC Youth archive." }] },
    "about-us": { title: "About Active Boys in Christ", category: "Our story", description: "Active Boys in Christ (ABC Youth) is a Flint nonprofit equipping young people and families through skilled trades, STEM, culinary arts, academic support, and life skills.", sections: [{ title: "Our mission", text: "Support and celebrate lifelong learning and community growth by empowering youth and families across Mid-Michigan through skilled trades and life skills." }, { title: "Founded by Derrick D. Watkins", text: "Established in 2017, ABC Youth grew from founder Derrick Watkins’s experience in Flint and his belief that young people deserve access to mentors and career choices beyond the traditional college path." }, { title: "Our commitment", text: "ABC Youth describes a commitment to racial equity and equal access to mentorship and workforce development for Flint youth." }, { title: "Learning through projects", text: "Past programs have included carpentry, plumbing, electrical work, culinary arts, STEM, and community rehabilitation projects. Historic dates and enrollment figures are kept as archive context, not current schedules." }] },
    "our-story": { title: "Our story", category: "Our story", description: "A community-rooted program helping Flint youth discover possibilities in skilled trades and beyond.", sections: [{ title: "Why ABC Youth began", text: "Founder Derrick Watkins grew up in Flint and Beecher and saw that local students did not always have access to the same resources and career options as young people in other communities." }, { title: "Building strong children", text: "The organization creates practical opportunities through mentorship, skilled trades, STEM, culinary arts, and life-skills development." }] },
    "youth-development-center": { title: "Youth Development Center", category: "Our future", description: "A vision for a permanent hub where Flint youth can learn, practice, and build community.", sections: [{ title: "A home for opportunity", text: "ABC Youth’s 15,000-square-foot center is planned as a welcoming hub for youth engagement, career exploration, learning, and recreation." }, { title: "Spaces for learning", text: "The vision includes trades labs, a commercial kitchen, classroom space, a recreation area, and outdoor gathering spaces." }, { title: "Project budget", text: "The original project outline lists land, building, capital reserve, and endowment funding goals. Contact ABC Youth for current campaign details." }] },
    "youth-training-center-abc": { title: "ABC Youth Training Center", category: "Our future", description: "See the plans for a community learning center on Flint’s East Side.", sections: [{ title: "Hands-on learning", text: "Planned learning spaces support carpentry, plumbing, electrical, STEM, literacy, math, and life-skills activities." }, { title: "A community hub", text: "The center’s vision combines career preparation with classrooms, a commercial kitchen, recreation, and outdoor youth space." }] },
    "skilled-trades-program": { title: "Skilled Trades Program · Archived Application Status", category: "Archived confirmation", description: "The original URL shows a 2024 application-processing notice, not a current program application.", sections: [{ title: "Historic notice", text: "The source page says a child’s application was being processed for the 2024 Skilled Trades Program, with an email expected by June 1, 2024. That notice is outdated; contact ABC Youth for current opportunities." }] },
    "stem-trades": { title: "STEM & Skilled Trades", category: "Programs", description: "Connect science, technology, engineering, and mathematics to practical building projects.", sections: [{ title: "Applied STEM", text: "Hands-on projects help youth see how measurement, design, and problem-solving show up in careers and everyday life." }] },
    "skilled-trades-projects-youth": { title: "Skilled Trades Projects for Youth", category: "Programs", description: "Explore community projects where youth learn through real work and supportive mentorship.", sections: [{ title: "Practice real skills", text: "Project-based learning gives students a chance to explore tools, materials, planning, and teamwork with adult guidance." }] },
    "culinary-arts": { title: "Culinary Arts", category: "Programs", description: "A hands-on introduction to cooking, food safety, and kitchen teamwork.", sections: [{ title: "What youth learn", text: "The source page describes a four-week program for ages 7–17, including recipes, food handling, kitchen tools, teamwork, time management, and cooking techniques." }, { title: "Program availability", text: "Dates and enrollment may change. Contact ABC Youth for the current program schedule." }] },
    "stem-integration": { title: "STEM Integration", category: "Programs", description: "Connect science, technology, engineering, and mathematics with practical trade skills.", sections: [{ title: "STEM in the real world", text: "The source page describes a four-week program for ages 7–17 with engineering challenges, robotics, circuit boards, electrical concepts, measurement, and collaborative problem-solving." }, { title: "Program availability", text: "This remake does not process enrollment. Contact ABC Youth to confirm current dates and eligibility." }] },
    "academic-help": { title: "Academic Help & Tutoring", category: "Programs", description: "Tutoring supports students in math, science, social studies, and language arts.", sections: [{ title: "One-on-one learning support", text: "The source page describes tutoring focused on reinforcing concepts, answering questions, and helping students with school assignments." }, { title: "Check current availability", text: "The original page references a past fall registration period. Ask ABC Youth about current sessions and enrollment." }] },
    "summer": { title: "Summer Program", category: "Programs", description: "A summer of skilled trades, STEM, life skills, food, friendship, and community.", sections: [{ title: "A full summer of learning", text: "Youth build confidence, discover new interests, strengthen life skills, and learn alongside peers and supportive adults." }, { title: "Program details", text: "Dates, eligibility, and enrollment availability can change each year. Contact ABC Youth for current program information." }] },
    "volunteer": { title: "Volunteer with ABC Youth", category: "Get involved", description: "Mentor, tutor, share a skill, or support a community event.", sections: [{ title: "Bring your time and experience", text: "Volunteers support youth through mentorship, tutoring, program activities, and special events." }, { title: "Start a conversation", text: "Tell us what you are interested in and the ABC Youth team can share current volunteer needs and next steps." }] },
    "volunteer-2": { title: "Volunteer with ABC Youth", category: "Get involved", description: "Help shape young lives through mentorship and hands-on learning.", sections: [{ title: "Make a difference", text: "Whether you support training programs, mentor a student, or lend a hand at events, your time helps create a stronger community." }] },
    "become-a-volunteer": { title: "Become a Volunteer", category: "Get involved", description: "Join the people who help youth learn, grow, and thrive.", sections: [{ title: "Ways to participate", text: "Explore mentoring, tutoring, program support, and special-event volunteering. Contact ABC Youth for current opportunities." }] },
    "job-shadowing-opportunities": { title: "Job Shadowing Opportunities", category: "Workforce", description: "Local contractors introduce young people to trades and real-world work.", sections: [{ title: "Explore a career", text: "Job shadowing gives youth ages 16–24 a chance to observe and learn from local contractors in a real work setting." }, { title: "Paid, hands-on experience", text: "The workforce placement is designed to provide practical learning. Future employment is not guaranteed and depends on the contractor." }] },
    "job-shadowing-expansion": { title: "Job Shadowing Expansion", category: "Workforce", description: "Four weeks of career exposure for youth ages 16–24, with no previous experience listed as a requirement on the source page.", sections: [{ title: "Explore skilled trades", text: "The source page describes observing professionals and exploring carpentry, electrical work, plumbing, and life skills." }, { title: "Practical experience", text: "Participants learn about workplace tasks, tools, safety, teamwork, communication, time management, and possible career pathways." }, { title: "Check current availability", text: "Program dates and placements can change. Contact ABC Youth before making plans." }] },
    "job-shadowing-application": { title: "Job Shadowing Application", category: "Applications", description: "The original route is part of ABC Youth’s workforce application pathway.", sections: [{ title: "Current application status", text: "This static remake does not collect or store applications. Contact ABC Youth to confirm current eligibility, dates, and secure application instructions." }] },
    "2026-workforce-placement": { title: "2026 Workforce Placement Application", category: "Applications", description: "A paid, hands-on job-shadowing opportunity for applicants ages 16–24.", sections: [{ title: "Eligibility", text: "The original application is limited to youth ages 16–24. One application per person is requested." }, { title: "Please note", text: "Participants may be considered for employment by a contractor, but employment is not guaranteed. This remake does not submit applications." }] },
    "tutoring-schedule": { title: "Tutoring Schedule", category: "Academic support", description: "Program schedules can change; contact ABC Youth for the latest tutoring calendar.", sections: [{ title: "Current schedule", text: "The published schedule is archived. Reach the office for current dates, availability, and tutoring details." }] },
    "tutoring-request": { title: "Tutoring Request", category: "Applications", description: "Ask ABC Youth about current tutoring support and enrollment steps.", sections: [{ title: "Archived form", text: "The source page contains an older tutoring form. This remake does not collect student records, health details, guardian consents, or emergency information." }] },
    "tutoring-application": { title: "Tutoring Application", category: "Applications", description: "Contact ABC Youth for current tutoring application instructions.", sections: [{ title: "Secure enrollment", text: "This page is an informational remake only. It does not submit or store applications or sensitive information." }] },
    "tutoring-youth-application": { title: "Youth Tutoring Application", category: "Applications", description: "Find out how families can ask about tutoring support.", sections: [{ title: "Next steps", text: "Please contact ABC Youth for current enrollment availability and the official application process." }] },
    "tutoring-volunteer": { title: "Tutor Application: Become a Tutor", category: "Get involved", description: "The source page seeks volunteers who enjoy supporting young people through tutoring.", sections: [{ title: "Tutor interest", text: "The original listing mentions a $20–$25 stipend and asks applicants to select subjects they prefer. Confirm current openings, stipend, and screening requirements directly with ABC Youth." }, { title: "No application data collected", text: "This remake does not submit or store tutor applications. Contact the office for the current official form." }] },
    "applications-forms": { title: "Applications & Forms", category: "Get involved", description: "Find the right next step for youth programs, volunteering, workforce placement, or tutoring.", sections: [{ title: "A note about applications", text: "This remake offers a general inquiry only. It does not replace official program forms, collect enrollment records, or confirm a place in a program." }] },
    "volunteer-application": { title: "Volunteer Application", category: "Applications", description: "Ask about current volunteer openings and screening requirements.", sections: [{ title: "Application status", text: "This is an informational page. Contact ABC Youth to receive the current official application; no volunteer data is submitted here." }] },
    "volunteer-application-2": { title: "2026 Volunteer Application", category: "Applications", description: "The original sitemap lists a 2026 volunteer application route.", sections: [{ title: "Application status", text: "This static remake preserves the URL but does not collect or store volunteer applications. Contact ABC Youth for the current official form and screening instructions." }] },
    "2025-summer-youth-application": { title: "2026 Summer STEM & Skilled Trades Application", category: "Applications", description: "The source page title identifies a summer program application for youth ages 7–17.", sections: [{ title: "Program application", text: "The original route has a 2025-era slug but its current page title refers to the 2026 Summer STEM & Skilled Trades Program for ages 7–17." }, { title: "No enrollment submissions", text: "This remake does not collect application data. Contact ABC Youth for the official form and current enrollment status." }] },
    "powers-capstone-application": { title: "Powers Capstone Application", category: "Applications", description: "An archived application route from the original sitemap.", sections: [{ title: "Archived application", text: "This static route preserves the original URL. Contact ABC Youth to ask whether this opportunity is currently available." }] },
    "contact-us": { title: "Contact ABC Youth", category: "Contact", description: "Connect with the ABC Youth team in Flint, Michigan.", sections: [{ title: "Visit or call", text: "2715 North Averill Ave, Flint, Michigan 48506 · (810) 391-2296" }, { title: "Email", text: "contact@activeboysinchrist.org · activeboysinchrist@gmail.com" }] },
    "contact": { title: "Contact ABC Youth", category: "Contact", description: "Questions about volunteering, programs, or partnerships? Get in touch.", sections: [{ title: "Office", text: "2715 North Averill Ave, Flint, Michigan 48506 · (810) 391-2296" }, { title: "Email", text: "contact@activeboysinchrist.org · opportunities@activeboysinchrist.org" }] },
    "sponsor": { title: "Partner with ABC Youth", category: "Get involved", description: "Community partners help make youth learning and career opportunities possible.", sections: [{ title: "Invest in opportunity", text: "Sponsorship supports programs, skill-building, and experiences that help young people grow." }, { title: "Talk with our team", text: "Contact ABC Youth to discuss partnership options and current community priorities." }] },
    "annual-gala": { title: "Annual Gala", category: "Events", description: "A community gathering celebrating young people and the partners who support them.", sections: [{ title: "Historical event information", text: "The source page lists a past gala and historical ticket tiers. Dates and prices may be out of date; contact ABC Youth for current events." }] },
    "field-trips-and-activities": { title: "Field Trips & Activities", category: "Events", description: "Experiences beyond the classroom help young people connect learning with community.", sections: [{ title: "Learning through experience", text: "ABC Youth activities create opportunities for students to explore, build relationships, and discover new interests." }] },
    "jimmy-johns-stadium-field-trip": { title: "Jimmy John’s Stadium Field Trip", category: "Events", description: "An archived field-trip listing from the original site.", sections: [{ title: "Past event", text: "The original listing describes a youth trip to a baseball game. Contact ABC Youth for current activity schedules." }] },
    "building-fundraiser-campaign": { title: "Building Fundraiser Campaign", category: "Support ABC Youth", description: "Support a welcoming home for youth learning, skilled trades, and STEM.", sections: [{ title: "Help build the future", text: "Campaign priorities and funding goals can change. Contact ABC Youth for up-to-date giving information." }] },
    "training-center-fundraiser": { title: "Training Center Fundraiser", category: "Support ABC Youth", description: "Help create classrooms, labs, and gathering spaces for Flint youth.", sections: [{ title: "A place to grow", text: "The planned center brings practical education, mentorship, and community activity together under one roof." }] },
    "donate-now": { title: "Support ABC Youth", category: "Giving", description: "Your support helps expand access to skilled trades, STEM, academic support, and life skills.", sections: [{ title: "Your gift matters", text: "Contributions can help provide materials, mentoring, safe learning spaces, and youth programming." }, { title: "Payments are not enabled here", text: "This static remake does not collect payment information or complete donations. Contact ABC Youth for a current secure giving option." }] },
    "donations": { title: "Donations", category: "Giving", description: "Learn how support helps young people and families in Flint.", sections: [{ title: "Giving information", text: "This route is informational. No payment is accepted or stored on this remake." }] },
    "our-team": { title: "Our Team", category: "About ABC Youth", description: "Meet the people and community partners who help youth discover what is possible.", sections: [{ title: "A community effort", text: "ABC Youth brings together staff, volunteers, mentors, families, and local organizations to support young people." }] },
    "gallery": { title: "ABC Youth Gallery", category: "Community", description: "A look at learning, building, mentoring, and growing together.", sections: [{ title: "Moments from the work", text: "Explore a selection of program imagery from the original homepage and discover stories across the site." }] },
    "gallery-abc": { title: "ABC Youth Gallery", category: "Community", description: "Photos and stories from programs, projects, and the community.", sections: [{ title: "A growing story", text: "Young people learn best when they can participate, practice, and celebrate progress together." }] },
    "cleenhearts-shop": { title: "Legacy Shop Catalog", category: "Legacy catalog", description: "The original sitemap includes a furniture catalog. Products are shown as legacy listings only.", sections: [{ title: "No shopping or checkout", text: "This remake has no connected product inventory, cart, account system, or payment processor. Do not treat these listings as available for purchase." }] },
    "our-volunteer": { title: "Our Volunteers", category: "Get involved", description: "People who share their time and skills help create meaningful experiences for youth.", sections: [{ title: "Thank you for showing up", text: "Mentors, tutors, event helpers, and skilled-trade professionals each make the ABC Youth community stronger." }] },
    "news-grid-right-sidebar": { title: "ABC Youth News", category: "News", description: "Stories and updates about programs, community partnerships, and youth opportunities.", sections: [{ title: "News archive", text: "Browse published stories and features from the original site through the news categories and sitemap directory." }] },
    "news-grid-left-sidebar": { title: "ABC Youth News", category: "News", description: "Updates from the organization and the people who make its work possible.", sections: [{ title: "News archive", text: "The original site includes program updates and community coverage. Older stories are preserved as archival content." }] },
    "whats-new": { title: "What’s New at ABC Youth", category: "News", description: "Catch up on program updates, community events, and youth milestones.", sections: [{ title: "Recent updates", text: "News and schedule details change over time. Contact ABC Youth for the latest information." }] },
    "page-with-left-sidebar": { title: "Legacy Page Layout: Left Sidebar", category: "Legacy design sample", description: "A route preserved from the source sitemap’s old page-layout demo collection.", sections: [{ title: "About this route", text: "The original site includes older theme demonstration pages. This remake keeps the URL reachable while presenting it in the ABC Youth design system." }] },
    "page-with-right-sidebar": { title: "Legacy Page Layout: Right Sidebar", category: "Legacy design sample", description: "A route preserved from the source sitemap’s old page-layout demo collection.", sections: [{ title: "About this route", text: "This legacy route is retained for URL continuity and is presented with current ABC Youth branding." }] },
    "typography": { title: "Typography Showcase", category: "Legacy design sample", description: "A preserved typography demonstration route from the original theme sitemap.", sections: [{ title: "Readable by design", text: "ABC Youth pages use clear headings, readable paragraphs, accessible controls, and a consistent visual hierarchy." }] },
    "courses": { title: "Courses", category: "Legacy learning portal", description: "A legacy learning-platform route listed by the original sitemap.", sections: [{ title: "No classes connected", text: "This remake does not have a course system or instructor accounts. Contact ABC Youth to ask about current learning opportunities." }] },
    "instructor": { title: "Instructor Profile", category: "Legacy learning portal", description: "A legacy learning-platform profile route.", sections: [{ title: "Learning portal inactive", text: "No instructor profile or course platform is connected in this static remake." }] },
    "instructors": { title: "Instructors", category: "Legacy learning portal", description: "A legacy learning-platform directory route.", sections: [{ title: "Learning portal inactive", text: "This route is retained for URL continuity. Contact ABC Youth for current program staff and mentors." }] },
    "lp-become-a-teacher": { title: "Become a Teacher", category: "Legacy learning portal", description: "A legacy teaching-platform route from the source sitemap.", sections: [{ title: "Learning portal inactive", text: "No teacher registration or course publishing is enabled in this static remake." }] },
    "donor-dashboard-2": { title: "Donor Dashboard", category: "Account access", description: "A legacy donor-account route preserved from the source sitemap.", sections: [{ title: "Accounts are not enabled", text: "No sign-in, donor records, or account data are connected. This page will not request credentials." }] },
    "donor-dashboard-3": { title: "Donor Dashboard", category: "Account access", description: "A legacy donor-account route preserved from the source sitemap.", sections: [{ title: "Accounts are not enabled", text: "No sign-in, donor records, or account data are connected. This page will not request credentials." }] }
  };

  const productInfo = {
    "round-chair": ["Round Chair", "shop-image-11.jpg"],
    "sofa-seat": ["Sofa Seat", "shop-image-2.jpg"],
    "white-chair": ["White Chair", "shop-image-8.jpg"],
    "big-sofa": ["Big Sofa", "shop-image-10.jpg"],
    "long-stool": ["Long Stool", "shop-image-4.jpg"],
    "classy-chair": ["Classy Chair", "shop-image-9.jpg"],
    "boss-sofa": ["Boss Sofa", "shop-image-3.jpg"],
    "office-chair": ["Office Chair", "shop-image-7.jpg"],
    "long-chair": ["Long Chair", "shop-img-1.jpg"],
    "sofa-chair": ["Sofa Chair", "shop-image-6.jpg"]
  };

  const internalPaths = [...new Set(Object.values(sitemapGroups).flat())];
  const inventoryGroups = { ...sitemapGroups, sitemap: ["/site-map/"] };
  const allPaths = [...new Set([...internalPaths, "/site-map/"])];
  const routeMap = new Map(allPaths.map((path) => [normalizePath(path), path]));
  const homePath = normalizePath(window.location.pathname);
  const homeAliasPaths = new Set(["/home/", "/home-two/", "/home-three/", "/home-four/", "/home-five/", "/home-dark/", "/home-rtl/", "/home-boxed/", "/onepage-home-one/", "/onepage-home-three/", "/onepage-home-four/", "/onepage-home-five/"]);
  const isHome = homePath === "/" || homePath === "/index.html" || homeAliasPaths.has(homePath);
  const navTargets = { "#about": "/about-us/", "#programs": "/summer/", "#skills": "/skilled-trades-program/", "#center": "/youth-training-center-abc/", "#events": "/events-grid/", "#donate": "/donate-now/", "#contact": "/contact-us/", "#partners": "/sponsor/", "#forms": "/applications-forms/", "#top": "/" };

  function normalizePath(path) {
    const decoded = decodeURIComponent(path.split("?")[0].split("#")[0]);
    if (decoded === "/index.html" || decoded === "") return "/";
    return decoded.endsWith("/") ? decoded : decoded + "/";
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function titleFromPath(path) {
    const parts = path.split("/").filter(Boolean);
    const value = parts[parts.length - 1] || "Home";
    return value.replace(/[-_]+/g, " ").replace(/\babc\b/gi, "ABC").replace(/\bstem\b/gi, "STEM").replace(/\bpos\b/gi, "P.O.S.").replace(/\blp\b/gi, "Learning Portal").replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  function classify(path) {
    if (path === "/site-map/") return "Sitemap directory";
    if (path === "/cleenhearts-shop/") return "Legacy catalog";
    if (path.startsWith("/product/")) return "Legacy catalog product";
    if (path.startsWith("/category/") || path.startsWith("/product-category/")) return "Archive category";
    if (path.startsWith("/author/")) return "Author archive";
    if (path.startsWith("/header/")) return "Legacy header sample";
    if (path.startsWith("/footer/")) return "Legacy footer sample";
    if (path.startsWith("/megamenu/")) return "Legacy menu sample";
    if (["/cart/", "/checkout/", "/cleenhearts-checkout/", "/skilledtrades-cart/", "/lp-checkout/", "/wishlist/"].includes(path)) return "Store tools · disabled";
    if (["/my-account/", "/my-account-2/", "/login/", "/register/", "/lp-profile/", "/confirmations/"].includes(path) || path.includes("donor-dashboard")) return "Account access · disabled";
    if (path.includes("application") || path.includes("workforce-placement") || path.includes("skilled-trades-program") || path.includes("tutoring-request") || path.includes("volunteer-end-of-program-survey") || path.includes("pos-test") || path.includes("pos-child")) return "Forms & applications · informational";
    if (path.includes("donation") || path.includes("donate") || path.includes("fundraiser") || path.includes("campaign")) return "Giving · informational";
    if (["/courses/", "/instructor/", "/instructors/", "/lp-become-a-teacher/"].includes(path)) return "Legacy learning portal · disabled";
    if (path.includes("home-") || path.includes("onepage-home") || path === "/home/") return "Legacy homepage sample";
    if (path.includes("news-") || path.includes("carousel") || path.includes("grid") || path.includes("gallery")) return "News, events & gallery";
    return "ABC Youth page";
  }

  function getDetails(path) {
    const slug = path.split("/").filter(Boolean).pop() || "home";
    if (pageDetails[slug]) return pageDetails[slug];
    if (productInfo[slug]) return { title: productInfo[slug][0], category: "Legacy catalog", description: "A product URL preserved from the original sitemap. This listing is informational only; no inventory, cart, or payment service is connected.", sections: [{ title: "Purchase status", text: "Purchasing is disabled in this remake. Contact ABC Youth before relying on any legacy catalog information." }] };
    const category = classify(path);
    const title = titleFromPath(path);
    let description = "A page preserved from the Active Boys in Christ sitemap and restyled with the current ABC Youth look.";
    let text = "This route remains available for continuity with the source website. Use the sitemap directory and the current navigation to explore related ABC Youth information.";
    if (category.includes("disabled")) text = "This legacy route is visible for reference, but the related service is not configured. No payments, credentials, account changes, or personal records are collected on this page.";
    if (category.includes("informational")) text = "This is an informational recreation of a legacy form route. It does not submit or store applications. Contact ABC Youth for the current official form and instructions.";
    if (category.includes("sample")) { description = "A legacy site-design sample included in the original WordPress sitemap."; text = "This legacy template route is preserved under the same URL and presented in the ABC Youth design system rather than the old theme demo."; }
    if (category === "Archive category") text = "Browse related stories and archived program updates from the source site. Current program information may have changed.";
    if (category === "Author archive") text = "Browse posts attributed to this original site author. This is a read-only archive; no account login is available.";
    return { title, category, description, sections: [{ title: category === "ABC Youth page" ? "About this page" : category, text }] };
  }

  function rewriteInternalLinks() {
    document.querySelectorAll("a[href]").forEach((anchor) => {
      const href = anchor.getAttribute("href");
      if (navTargets[href]) {
        anchor.setAttribute("href", navTargets[href]);
        return;
      }
      if (href && href.indexOf("https://activeboysinchrist.org") === 0) {
        try {
          const local = normalizePath(new URL(href).pathname);
          if (routeMap.has(local)) anchor.setAttribute("href", local);
        } catch (_) {}
      }
    });
    const mainNav = document.querySelectorAll("nav.main a");
    const targets = ["/about-us/", "/summer/", "/applications-forms/", "/youth-training-center-abc/", "/events-grid/", "/contact-us/"];
    mainNav.forEach((anchor, index) => { if (targets[index]) anchor.setAttribute("href", targets[index]); });
    const exploreList = document.querySelector("footer .footer-grid > div:nth-child(2) ul");
    if (exploreList && !exploreList.querySelector('[href="/site-map/"]')) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "/site-map/";
      link.textContent = "All pages · sitemap";
      item.appendChild(link);
      exploreList.appendChild(item);
    }
  }

  function activateRouteNavigation() {
    const header = document.getElementById("siteHeader");
    if (header) {
      const updateShadow = () => header.classList.toggle("scrolled", window.scrollY > 8);
      window.addEventListener("scroll", updateShadow, { passive: true });
      updateShadow();
    }
    const burger = document.getElementById("burger");
    const menu = document.getElementById("mobileMenu");
    if (burger && menu) {
      burger.addEventListener("click", function () {
        const open = menu.classList.toggle("open");
        burger.setAttribute("aria-expanded", String(open));
        burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      });
      menu.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          menu.classList.remove("open");
          burger.setAttribute("aria-expanded", "false");
          burger.setAttribute("aria-label", "Open menu");
        }
      });
    }
  }

  function renderSections(details) {
    return (details.sections || []).map((section) => `<section class="route-story"><h2>${escapeHTML(section.title)}</h2><p>${escapeHTML(section.text)}</p></section>`).join("");
  }

  function renderDirectory() {
    return `<section class="route-story"><h2>Every sitemap URL, organized</h2><p>${internalPaths.length} unique source URLs are registered here, plus this directory page (${allPaths.length} routes total). The source page sitemap lists ${sitemapGroups.pages.length} page URLs. Archived templates, sample products, and account or payment routes remain available, but disabled services do not collect data.</p></section>${Object.entries(inventoryGroups).map(([group, paths]) => `<section class="route-list-group"><h2>${escapeHTML(titleFromPath("/" + group + "/"))} <span>${paths.length}</span></h2><ul>${paths.map((path) => `<li><a href="${escapeHTML(path)}">${escapeHTML(getDetails(path).title)}</a><code>${escapeHTML(path)}</code></li>`).join("")}</ul></section>`).join("")}`;
  }

  function renderProducts() {
    const paths = sitemapGroups.products.filter((path) => path.startsWith("/product/"));
    return `<section class="route-story"><h2>Legacy catalog</h2><p>The source sitemap lists furniture-template products. They are retained here as informational routes only; this remake has no inventory or checkout connected.</p></section><div class="route-product-grid">${paths.map((path) => { const details = getDetails(path); const slug = path.split("/").filter(Boolean).pop(); const image = productInfo[slug]?.[1]; return `<a class="route-product" href="${escapeHTML(path)}"><img src="https://activeboysinchrist.org/wp-content/uploads/2023/11/${escapeHTML(image || "shop-image-11.jpg")}" alt="${escapeHTML(details.title)}" loading="lazy"><strong>${escapeHTML(details.title)}</strong><span>Legacy listing · purchase disabled</span></a>`; }).join("")}</div>`;
  }

  function renderRelatedArchive(path) {
    let related = [];
    if (path.startsWith("/category/news")) related = sitemapGroups.posts.filter((entry) => entry.includes("spotlight") || entry.includes("feature") || entry.includes("now"));
    else if (path.startsWith("/category/programs")) related = sitemapGroups.posts.filter((entry) => entry.includes("summer") || entry.includes("program") || entry.includes("contractor"));
    else if (path === "/category/test/") related = sitemapGroups.posts.filter((entry) => entry.includes("pre-test"));
    else if (path.startsWith("/author/")) related = sitemapGroups.posts;
    else if (path.startsWith("/product-category/")) related = sitemapGroups.products.filter((entry) => entry.startsWith("/product/"));
    if (!related.length) return "";
    return `<section class="route-related"><h2>From the archive</h2><div class="route-related-grid">${related.map((entry) => `<a href="${escapeHTML(entry)}"><strong>${escapeHTML(getDetails(entry).title)}</strong><code>${escapeHTML(entry)}</code></a>`).join("")}</div></section>`;
  }

  function renderGallery(target, sourceImages) {
    if (!sourceImages.length) return;
    const gallery = document.createElement("div");
    gallery.className = "route-gallery";
    sourceImages.forEach((source, index) => {
      const image = document.createElement("img");
      image.src = source.src;
      image.alt = source.alt || `ABC Youth community photo ${index + 1}`;
      image.loading = "lazy";
      gallery.appendChild(image);
    });
    target.appendChild(gallery);
  }

  function attachInquiryForm(section) {
    const form = section.querySelector("form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (section.querySelector("#website")?.value) return;
      const data = new FormData(form);
      const subject = "ABC Youth inquiry: " + (data.get("Interest") || "General question");
      const body = ["Interest: " + (data.get("Interest") || "General question"), "Name: " + data.get("Name"), "Email: " + data.get("Email"), "Phone: " + (data.get("Phone") || "Not provided"), "Age range: " + (data.get("Age range") || "Not provided"), "Message:", data.get("Message")].join("\n");
      section.querySelector("#formStatus").textContent = "Your email app will open with a draft. Review it and press Send to contact ABC Youth.";
      window.location.href = "mailto:contact@activeboysinchrist.org?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  function renderRoute() {
    rewriteInternalLinks();
    window.ABC_SITEMAP_ROUTE_COUNT = allPaths.length;
    window.ABC_HOME_ROUTE = isHome;
    if (isHome) {
      if (homePath !== "/" && homePath !== "/index.html") document.title = `${titleFromPath(homePath)} | Active Boys in Christ — ABC Youth`;
      return;
    }
    activateRouteNavigation();

    const originalMain = document.querySelector("main#top");
    if (!originalMain) return;
    const gallerySources = Array.from(originalMain.querySelectorAll("img")).slice(0, 8).map((image) => ({ src: image.currentSrc || image.src, alt: image.alt }));
    const interestSection = document.querySelector("#forms")?.cloneNode(true);
    const pagePath = routeMap.has(homePath) ? homePath : null;
    const details = pagePath ? getDetails(pagePath) : { title: "Page not found", category: "Not found", description: "We could not find that page. Browse the full route directory or return to ABC Youth.", sections: [{ title: "Keep exploring", text: "The requested path is not listed in the source sitemap. Try the directory of pages or the home page." }] };
    const safeTitle = escapeHTML(details.title);
    const mainNav = document.querySelector("nav.main");
    document.body.classList.add("routed-page");
    document.title = `${details.title} | Active Boys in Christ — ABC Youth`;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) descriptionMeta.setAttribute("content", details.description);

    const pathKind = classify(homePath);
    const statusNotice = pathKind.includes("disabled") || pathKind.includes("informational") || pathKind === "Legacy catalog" || pathKind === "Legacy catalog product"
      ? `<aside class="route-notice" role="note"><strong>Informational remake only.</strong><span>No purchases, payments, sign-ins, or applications are processed or stored here. Contact ABC Youth for current secure services.</span></aside>`
      : "";
    const products = homePath === "/cleenhearts-shop/" ? renderProducts() : "";
    const directory = homePath === "/site-map/" || homePath === "/page/" ? renderDirectory() : "";
    const relatedArchive = renderRelatedArchive(homePath);
    const detailBody = directory || products || (relatedArchive ? relatedArchive + renderSections(details) : renderSections(details));
    originalMain.className = "route-main";
    originalMain.innerHTML = `<section class="route-hero"><div class="wrap"><a class="route-home" href="/">ABC Youth <span aria-hidden="true">/</span> Home</a><p class="kicker">${escapeHTML(details.category || pathKind)}</p><h1>${safeTitle}</h1><p class="route-lede">${escapeHTML(details.description)}</p></div></section><section class="route-content"><div class="wrap route-grid"><article class="route-article">${statusNotice}${detailBody}<div class="route-actions"><a class="btn btn-red" href="/contact-us/">Contact ABC Youth</a><a class="btn btn-outline" href="/site-map/">Browse all pages</a></div></article><aside class="route-aside"><span class="kicker">Flint, Michigan</span><h2>Build a brighter future</h2><p>Skilled trades, STEM, academic support, and life skills for youth across Mid-Michigan.</p><a href="/applications-forms/">Explore programs and forms <span aria-hidden="true">→</span></a><a href="tel:+18103912296">Call (810) 391-2296</a></aside></div></section>`;

    if (["/applications-forms/", "/contact-us/", "/contact/", "/contact-2/", "/contact-3/"].includes(homePath) && interestSection) {
      originalMain.querySelector(".route-article").appendChild(interestSection);
      attachInquiryForm(interestSection);
    }
    if (["/gallery/", "/gallery-3/", "/gallery-grid/", "/gallery-carousel/", "/gallery-abc/"].includes(homePath)) renderGallery(originalMain.querySelector(".route-article"), gallerySources);
    if (mainNav) mainNav.setAttribute("aria-label", "ABC Youth navigation");
  }

  renderRoute();
})();
