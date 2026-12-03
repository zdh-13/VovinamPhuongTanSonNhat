# PRD — Website Vovinam Phường Tân Sơn Nhất

> **Brief Description:** A public informational website introducing the Vovinam Club of Phường Tân Sơn Nhất. It provides information about Vovinam, club activities, instructors, classes, training schedules, and news. Visitors can browse the website freely and contact the club directly by phone if they wish to register for training.

---

## ① Overview

- **App name:** Website Vovinam Phường Tân Sơn Nhất
- **Tagline:** Võ Việt — Tự hào tinh thần Việt Nam.
- **Problem:** Information about the club, its activities, classes, and training schedules is not centralized in one online location. People who want to learn about or join the club may have difficulty finding accurate information and knowing whom to contact.
- **Solution:** Build a public informational website that introduces the club, provides training information, and publishes news and activities. Display the club's official contact phone number so interested visitors can call directly to ask questions and register for classes.
- **Platform:** Web (Responsive — supports mobile phones, tablets, and desktop computers).

---

## ② Target User

**Primary Persona: People interested in learning about and practicing Vovinam**

- **Name / Age / Occupation:** Hypothetical users aged approximately 6–35, including school students, university students, working professionals, and parents looking for martial arts classes for their children.
- **Daily Activities:** Use smartphones or computers to search for sports clubs, training locations, and class schedules.
- **Specific Pain Points:**
  - Difficulty finding centralized information about the club.
  - Lack of knowledge about Vovinam training content and activities.
  - Uncertainty about available classes, schedules, locations, and suitable age groups.
  - Not knowing which phone number to call to ask about classes or register.
- **Tools They Currently Use:** Google Search, Facebook, Zalo, and other social media platforms.

**Secondary Persona: Martial Arts Students and Parents**

- Want to follow club news, activities, and announcements.
- Want to check training schedules and class information.
- Want to view images of facilities and club-related activities.
- Want to find the club's contact phone number easily.

**Note:** All website visitors can access public content without creating an account or logging in. There are no administrator accounts or user accounts.

---

## ③ Features & User Stories

### 🟢 MUST (Required for MVP)

#### Feature 1: Homepage and Club Introduction

**Story:** As a first-time website visitor, I want to learn about Vovinam and the club, so that I can understand how the club operates and decide whether it is suitable for me.

**Done When:**
- ✅ The homepage has a clear layout and provides an overview of the club.
- ✅ Includes introductory content about Vovinam, its history, spirit, and values.
- ✅ Includes a dedicated page introducing the Vovinam Club of Phường Tân Sơn Nhất.
- ✅ Provides navigation to the main website pages.
- ✅ The interface displays properly on mobile phones, tablets, and desktop computers.
- ❌ Does not include forums, social networks, or community interaction features.
- ❌ Does not require visitors to create accounts or log in.

#### Feature 2: Instructor, Class, and Training Schedule Information

**Story:** As someone interested in practicing Vovinam, I want to view instructor information, available classes, and training schedules, so that I can find a suitable class before contacting the club.

**Done When:**
- ✅ Includes an instructor introduction page with text-based information such as full name, position, belt rank, specialization, and experience, where disclosure is permitted.
- ✅ Includes a page listing available classes and their details.
- ✅ Displays training schedules, time slots, locations, and suitable target groups once the information has been confirmed.
- ✅ Each class has an appropriate status, such as currently accepting students, upcoming, or temporarily suspended.
- ✅ Displays relevant contact information so visitors can ask about classes.
- ❌ Does not include student profiles, attendance tracking, competition result management, or tuition fee management.
- ❌ Does not display portrait photos, avatars, or personal profile images of any individual.

#### Feature 3: Contact Phone Number and Class Registration Information

**Story:** As someone who wants to join Vovinam training, I want to find the club's phone number easily, so that I can call directly to ask questions and register for a class.

**Done When:**
- ✅ Displays the club's official contact phone number on the Contact page.
- ✅ Makes the phone number easy to find on the homepage and other relevant pages.
- ✅ The phone number is clickable on supported devices and uses the `tel:` link format to initiate a phone call.
- ✅ Provides clear instructions encouraging interested visitors to call for class information and registration.
- ✅ Displays other verified contact information if available.
- ❌ Does not include online registration forms or contact forms.
- ❌ Does not collect or store visitors' personal information.
- ❌ Does not create user accounts or provide an online enrollment process.
- ❌ Does not integrate online payments or deposits.

### 🔵 SHOULD (Recommended, Not Urgent)

#### Feature 4: News, Events, and Media Library

**Story:** As a martial arts student or someone interested in the club, I want to view news, events, and media content, so that I can stay updated on the club's activities.

**Done When:**
- ✅ Includes a news listing page and individual article detail pages.
- ✅ Articles can be categorized.
- ✅ Includes a media library page with albums about club activities and facilities.
- ❌ Does not include livestreaming or live video broadcasting features.
- ❌ Does not include user comments, likes, or content submissions.

### 🟠 NICE TO HAVE (Future Enhancements)

- [ ] Advanced SEO Optimization — improve the website's visibility in Google search results.
- [ ] Google Maps Integration — display the club's location once its official address has been confirmed.
- [ ] Website Traffic Analytics — track visitor activity and measure interest in the website.
- [ ] Social Media Links — provide links to the club's official social media pages.
- [ ] Multilingual Support — add English or other languages if needed.

---

## ④ Tech Stack

| Layer | Technology | Reason for Selection |
|---|---|---|
| Frontend | Next.js 16, React 19, TypeScript | Build a modern website with SEO support that is easy to maintain and extend. |
| Styling | Tailwind CSS 4 | Build responsive interfaces quickly and consistently. |
| Content Management | Static content in the source code | Keep the website simple without requiring an administration panel or login system. |
| Database | Not required for the MVP | The website only displays informational content and does not need to collect or manage user data. |
| Auth | Not required | No user accounts, administrator accounts, or login functionality. |
| Storage | Local assets in the `public` directory | Store website images, illustrations, banners, and other static resources. |
| Hosting | Vercel | Deploy the Next.js website and support updates through GitHub. |
| Version Control | Git & GitHub | Manage source code and track changes over time. |
| Font | Times New Roman | Maintain a consistent font throughout the website according to the design requirements. |

---

## ⑤ Integration Points

### Vercel — Hosting and Deployment

1. Source code is managed through GitHub.
2. Vercel is connected to the GitHub repository.
3. When changes are pushed to the deployment branch, Vercel automatically builds and deploys the website.
4. The website is accessible through the domain configured for the project.
5. Website content updates are made through source code changes and redeployment.

❌ No user authentication, database connection, administrator dashboard, or server-side user management is required for the MVP.

### Phone Call — Direct Contact

1. The website displays the club's verified official phone number.
2. Visitors can view the number on the homepage and Contact page.
3. On supported mobile devices, visitors can tap the number to open the phone calling application.
4. Visitors contact the club directly to ask questions and register for training.

❌ The website does not process phone calls, automatically register students, or store call history.

---

## ⑥ Non-Functional Requirements

- **Performance:**
  - Target loading time for primary content is under 3 seconds under normal network and device conditions.
  - Optimize images and minimize unnecessary resource loading.
  - Use static rendering where appropriate to improve loading speed.
  - Avoid unnecessary backend requests and external dependencies.

- **Security:**
  - Use HTTPS.
  - Do not expose sensitive information in source code.
  - Use trusted and properly licensed website assets.
  - Keep dependencies updated.
  - No user authentication or personal data collection is required.

- **Responsive:** Both — Mobile, Tablet, and Desktop.

- **Concurrency:** Initial target of approximately 50 concurrent website visitors. This is an assumption for MVP testing, not a guaranteed maximum capacity.

- **Uptime:** Use the hosting service according to its current plan. No 99.9% SLA commitment is made for the MVP.

- **Maintainability:** Source code must have a clear structure, use TypeScript, include technical documentation, and be easy to extend.

- **Accessibility:** The interface should provide suitable color contrast, readable content, clear navigation, and basic keyboard accessibility.

- **Privacy:** The website does not collect or store visitors' personal information. Visitors contact the club directly through the displayed phone number.

---

## ⑦ Edge Cases & Error States

| Situation | Expected Behavior |
|---|---|
| User accesses a nonexistent URL | Display a 404 page. |
| No articles or classes are available | Display an appropriate empty state or hide the unavailable section. |
| Information has not been updated | Display an appropriate "information unavailable" message instead of generating fake data. |
| Training schedule is temporarily unavailable | Display a notice asking visitors to call the club for the latest information. |
| Class has been temporarily suspended | Clearly display its suspended status and do not suggest that registration is currently available. |
| Contact phone number has not been confirmed | Do not display a placeholder or fake phone number. |
| User taps the phone number on an unsupported device | Display the phone number as readable text so the visitor can copy it manually. |
| Image or video fails to load | Display a fallback image or hide the unavailable media item. |
| Sample data has not been replaced | Keep sample data clearly labeled during development and testing; do not present fake information as official club information. |
| Website fails to load | Display the browser's standard error page or the hosting provider's available error page. |
| External social media link is unavailable | Keep the rest of the website accessible and do not block the user from viewing other content. |

---

## ⑧ Success Metrics

These metrics will be evaluated after the website has been deployed and sample data has been replaced with verified information.

- **Week 1:**
  - The website operates reliably on mobile devices and desktop computers.
  - All main pages display correctly.
  - The club's official phone number is visible and clickable.
  - All verified official club information is displayed.
  - No critical navigation, layout, or content display issues remain.

- **Month 1:**
  - At least 100 website visits.
  - Visitors can easily find information about the club, classes, and training schedules.
  - The Contact page and click-to-call functionality work correctly.
  - The website displays accurate and up-to-date information.

- **Month 3:**
  - Maintain the website and update content regularly.
  - Reach at least 300 cumulative website visits, provided that actual user interest supports this target.
  - Evaluate website traffic and visitor interest.
  - Collect informal feedback from club members and visitors to identify possible improvements.

*Note: Traffic targets are reference goals and should be adjusted according to actual conditions. Integrating an analytics system is not mandatory for the MVP.*

---

## ⑨ Constraints & Assumptions

**Constraints:**

- **Budget:** Prioritize free plans from Vercel and GitHub during development and the MVP phase. Additional costs will only be considered when free-tier limits are exceeded or when there is an actual need.
- **Timeline:** Development will be carried out in phases. MUST features will be prioritized before SHOULD and NICE TO HAVE features. The exact implementation deadline has not yet been finalized.
- **Team Size:** The number of development team members has not yet been finalized. Work assignments should be determined based on the actual team.
- **Tech Constraints:**
  - Use Next.js, React, TypeScript, and Tailwind CSS.
  - Use Times New Roman consistently throughout the website.
  - The main interface and content must be in Vietnamese.
  - Do not develop a native mobile application in the MVP.
  - Do not implement user accounts, administrator accounts, login, or registration systems.
  - Do not build an administration dashboard or content management panel.
  - Do not use online registration forms or contact forms.
  - Do not collect or store visitors' personal information.
  - Do not use portrait photos, avatars, or personally identifiable images.
  - Do not implement payment, student management, attendance tracking, or tuition fee management.
  - Do not publish unverified information such as addresses, training schedules, phone numbers, achievements, or official personnel lists.

**Assumptions:**

- The club has a designated representative responsible for providing and verifying official information.
- The club can provide an official phone number for visitors to contact.
- Visitors will contact the club directly by phone to ask questions and register for classes.
- Website content will be updated by modifying the source code and redeploying the website.
- The website primarily serves as an informational platform.
- Users can access the website through a browser on mobile devices or desktop computers.
- Sample content is only used during development and testing; it must be replaced or hidden before the website is officially published.
- Website images may only include logos, symbols, banners, facility images, equipment, uniforms, and illustrations that do not identify real individuals. All assets must be used with appropriate permissions.
- No personal information is collected or stored by the website.

---

## Changelog

| Date | Changes | Updated By |
|---|---|---|
| 02/12/2026 | v1 — Initial PRD draft. | Development Team |
| 03/12/2026 | v2 — Simplified the project into a public informational website. Removed all login, user accounts, administrator dashboard, online registration forms, and database requirements. Added direct phone contact for class inquiries and registration. | Development Team |