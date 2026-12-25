# LapFarm: Animal and Pet Marketplace with an AI Chatbot

## Final Year Project Proposal

**Submitted by:** [Student Name(s)]  
**Registration number(s):** [Registration Number(s)]  
**Supervisor:** [Supervisor Name]  
**Department:** [Department Name]  
**Institution:** [University Name]  
**Submission date:** [Month, Year]

## Abstract

This project would propose LapFarm, a web-based platform for animal and pet owners, buyers, sellers, and veterinary professionals. The platform would bring animal-related information and services together with a marketplace where users would be able to browse listings, contact sellers, and purchase pets, farm animals, and related products. A conversational chatbot would be added to answer common animal-care questions, guide users toward relevant information, and recommend contacting a qualified veterinarian when a question would require professional assessment. The chatbot would not be presented as a substitute for veterinary care or emergency services.

The system would be developed as a responsive web application using Next.js, React, TypeScript, and MongoDB through Prisma. Planned marketplace functions would include account roles, seller-managed listings, search and filtering, shopping-cart and order workflows, and administrative review. The project would follow an iterative development and testing process. Its expected outcome would be a practical, accessible platform that would make animal-related services and buying and selling easier to discover while encouraging responsible animal care and transactions.

**Keywords:** LapFarm, animal marketplace, pet marketplace, chatbot, veterinary support, e-commerce

## Chapter 1: Introduction

### 1.1 Background

People who care for pets or farm animals would benefit from a single online place to find animal-care information, locate veterinary services, and discover animals or products offered by sellers. In many cases, these activities would require users to search across separate websites, social-media groups, and local contacts. This fragmentation could make it difficult to compare listings, identify trustworthy sellers, and find appropriate guidance.

LapFarm would address this need through a web platform focused on animals, pets, and livestock. It would combine community and veterinary-service features with an online marketplace. A chatbot would provide an additional way to ask general animal-care questions and find relevant guidance.

### 1.2 Problem Statement

Buyers and sellers of pets and farm animals would often lack a dedicated, organized marketplace that would support searchable listings and clear seller information. Animal owners could also have difficulty finding initial guidance for common care questions or deciding when professional help would be appropriate. A platform that would combine marketplace discovery with a carefully limited chatbot could help address these needs, provided that animal welfare, seller accountability, and the limitations of automated advice would be considered from the beginning.

### 1.3 Aim

The aim of this project would be to design and develop LapFarm as a responsive animal and pet platform that would support animal-related information, veterinary-service discovery, a marketplace for buying and selling animals and pets, and a chatbot for general animal-care guidance.

### 1.4 Objectives

The project would:

1. Develop a responsive web application for users, sellers, veterinary professionals, and administrators.
2. Provide searchable animal and pet listings with relevant details, images, location, price, and seller information.
3. Support the buying and selling workflow, including seller listing management, buyer enquiries, cart or order handling where appropriate, and order-status tracking.
4. Add a chatbot that would answer general animal-care questions and direct users to veterinary professionals for urgent, uncertain, or individualized medical concerns.
5. Provide administrative tools for reviewing accounts, listings, and reported content.
6. Evaluate usability, functional correctness, security, and the clarity of animal-welfare safeguards.

### 1.5 Scope

The proposed system would include:

- Account registration, sign-in, and role-based access for buyers, sellers, veterinary professionals, and administrators.
- Listings for pets and farm animals, with category, breed or type, age where known, location, price, description, photographs, and seller contact details.
- Search, filtering, listing details, and seller-managed listing creation, editing, and availability updates.
- A buyer workflow for enquiries and purchasing. Any checkout, payment, delivery, or handover process would be limited to what could be implemented and legally supported within the project scope.
- A marketplace for animal-related products, such as feed and care supplies, if included in the agreed implementation scope.
- A chatbot for general information and care guidance, with clear limits and escalation advice.
- Veterinary-service discovery and relevant informational content.
- Administrative review and basic reporting or moderation tools.

The system would not claim to diagnose or treat animals. It would not guarantee the health, temperament, ownership, or authenticity of any listed animal. Users would be advised to verify information, inspect animals responsibly, and follow applicable local laws and animal-welfare requirements before completing a transaction.

### 1.6 Significance

The project would offer buyers and sellers a more organized place to discover and manage animal listings. It would help users find animal-care resources and veterinary professionals, while the chatbot would provide an accessible first point of information. The project would also demonstrate how a web application could combine user roles, searchable listings, order workflows, and conversational assistance in a focused domain.

## Chapter 2: Proposed System

### 2.1 Overview

LapFarm would be delivered as a browser-based application with a responsive interface. Users would be able to browse public information and listings, while authenticated users would access role-specific functions. Sellers would manage their listings; buyers would search, enquire, and initiate purchases; veterinary professionals would maintain relevant professional information; and administrators would review users and marketplace content.

### 2.2 Main Modules

**User and access management:** The system would support registration, authentication, user profiles, and access controls appropriate to each role.

**Animal and pet marketplace:** Sellers would be able to create and maintain animal listings. Buyers would be able to browse and filter by animal type, location, price, and other available attributes. Listings would provide enough information to support informed enquiries.

**Product marketplace and orders:** The platform would support animal-related product listings and a cart/order workflow. The existing product, cart, and order data structures would provide a starting point; dedicated animal-listing data and transaction rules would be designed for the proposed animal marketplace.

**Chatbot:** Users would be able to ask general animal-care questions through a chat interface. Responses would be informational, would avoid claiming to diagnose an animal, and would encourage veterinary assessment for serious symptoms, emergencies, or questions requiring a professional examination. The final choice of chatbot service or knowledge source would be confirmed during implementation.

**Veterinary services and information:** Users would be able to discover veterinary professionals and related services. Educational content would help users locate relevant information without replacing professional advice.

**Administration and moderation:** Administrators would be able to review seller accounts and listings, respond to reports, and manage inappropriate or misleading content. The system would define a process for handling listings that could raise animal-welfare or legal concerns.

### 2.3 Proposed User Roles

- **Visitor:** Would browse public content, veterinary information, and available listings.
- **Buyer or animal owner:** Would manage a profile, search listings, contact sellers, and manage purchases or orders.
- **Seller:** Would create and manage animal or product listings and review relevant buyer enquiries or orders.
- **Veterinary professional:** Would maintain a professional profile and provide information about available services.
- **Administrator:** Would manage accounts, review content, and handle reports or moderation tasks.

### 2.4 Functional Requirements

The system would allow users to:

1. Register, sign in, and manage account information.
2. Browse and search animal, pet, and product listings.
3. Filter listings using available categories and attributes.
4. View listing details and seller information.
5. Allow approved sellers to create, edit, deactivate, and review their listings.
6. Submit buyer enquiries and manage purchase or order information.
7. Use a chatbot for general animal-care questions and receive appropriate escalation guidance.
8. Discover veterinary professionals and their services.
9. Report potentially misleading or unsafe listings.
10. Allow administrators to review seller status, listings, and reports.

### 2.5 Non-Functional Requirements

- **Usability:** The interface would be understandable to users with different levels of technical experience.
- **Responsiveness:** Pages would adapt to desktop, tablet, and mobile screen sizes.
- **Security:** Authentication, authorization, input validation, and secure handling of personal data would be applied.
- **Performance:** Search and listing pages would load within acceptable times under the expected project workload.
- **Reliability:** Errors in marketplace and chatbot workflows would be handled with clear feedback.
- **Maintainability:** The application would use modular components and documented data structures.
- **Accessibility:** Forms, navigation, labels, and contrast would be designed to support accessible use.

## Chapter 3: Methodology and Technical Design

### 3.1 Development Methodology

The project would use an iterative development methodology. Requirements would first be refined into user stories and acceptance criteria. The team would then implement the system in manageable increments, test each increment, and use feedback to refine the next iteration. This approach would allow the marketplace, chatbot, and moderation requirements to be evaluated progressively.

### 3.2 Proposed Technology Stack

The project would use the technologies already represented in the workspace, subject to confirmation during implementation:

- **Frontend and web framework:** Next.js and React.
- **Programming language:** TypeScript.
- **Styling:** Tailwind CSS.
- **Database access:** Prisma ORM.
- **Database:** MongoDB.
- **Authentication:** NextAuth.js, with role-based authorization.
- **Image storage:** Cloudinary, if retained for listing and profile images.
- **Chatbot integration:** A suitable conversational AI service or curated knowledge-backed approach would be selected after evaluating privacy, cost, accuracy, and safety requirements.

### 3.3 High-Level Architecture

The browser interface would send requests to application routes and APIs. The application layer would validate requests, enforce user permissions, and coordinate business logic. Prisma would provide database access to MongoDB. External services, such as image storage and the selected chatbot provider, would be accessed through server-side integrations where practical. Sensitive credentials would be stored in environment configuration and would not be exposed in client-side code.

### 3.4 Data Design

The database design would include users, seller profiles or statuses, animal listings, product listings, carts or enquiries, orders, veterinary profiles, and moderation records. Animal listings would be modeled separately from ordinary products because animal-specific information, availability, welfare checks, and handover requirements would differ from product inventory. The exact fields and relationships would be finalized during requirements analysis.

## Chapter 4: Testing and Evaluation

Testing would be carried out throughout development and would include:

- **Unit testing:** Would check validation rules and individual business functions.
- **Integration testing:** Would verify API, database, authentication, and external-service interactions.
- **Functional testing:** Would validate registration, listing management, searching, enquiries, orders, chatbot interactions, and moderation workflows against acceptance criteria.
- **Usability testing:** Would gather feedback from representative users on navigation, readability, and task completion.
- **Security checks:** Would review access controls, input validation, session handling, and protection of user data.
- **Chatbot evaluation:** Would assess whether responses remain within the intended informational scope, communicate uncertainty, and direct urgent cases to qualified professionals.

Evaluation results would be documented, and issues identified during testing would be prioritized and addressed before the final demonstration.

## Chapter 5: Project Plan

The following indicative schedule would be adjusted to match the institution's semester dates:

| Phase | Planned work | Indicative duration |
|---|---|---:|
| 1 | Requirements gathering and proposal approval | 2 weeks |
| 2 | System analysis, user stories, and interface design | 2 weeks |
| 3 | Database design, authentication, and role management | 3 weeks |
| 4 | Animal and product marketplace implementation | 4 weeks |
| 5 | Chatbot and veterinary-information integration | 3 weeks |
| 6 | Administration, moderation, and workflow completion | 2 weeks |
| 7 | Testing, evaluation, and refinement | 3 weeks |
| 8 | Final documentation and presentation preparation | 2 weeks |

## Chapter 6: Risks and Mitigation

| Risk | Proposed mitigation |
|---|---|
| Inaccurate or misleading animal listings | Seller verification, required listing details, user reporting, and administrative review would be considered. |
| Animal-welfare or legal concerns | Listing rules and review procedures would be designed around applicable local requirements; the platform would not replace regulatory oversight. |
| Incorrect chatbot guidance | The chatbot would be limited to general information, communicate uncertainty, and recommend professional care when appropriate. |
| Privacy or security issues | Personal information would be minimized, access would be role-based, and credentials would be protected. |
| Third-party service limits or costs | The chatbot and image-storage integrations would be evaluated early, with a fallback plan for development and demonstration. |
| Scope growth | Core deliverables would be prioritized, and optional payment, delivery, or advanced AI features would be included only if time and approvals allowed. |

## Expected Outcome

At the end of the project, LapFarm would provide a working web application prototype that would bring animal and pet listings, seller and buyer workflows, animal-related products, veterinary-service discovery, and a general animal-care chatbot into one platform. The project would be evaluated against its requirements, with particular attention to usability, responsible listing practices, and clear chatbot limitations.

## Conclusion

This proposal would develop LapFarm as a focused digital platform for animal owners, buyers, sellers, and veterinary professionals. By combining a marketplace for buying and selling animals and pets with animal-related products and a carefully scoped chatbot, the project would aim to make discovery and basic information access more convenient. The design would treat animal welfare, user privacy, seller accountability, and professional veterinary guidance as important requirements throughout development.

## References

The final report would include the sources consulted during implementation and evaluation. Suitable technical references would include the official documentation for Next.js, React, TypeScript, Prisma, MongoDB, and NextAuth.js, together with applicable local animal-welfare and animal-trade regulations. The exact editions, access dates, and citation style would be added according to the institution's requirements.