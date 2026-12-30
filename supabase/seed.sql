-- ============================================================================
-- Chirag Sedhai Portfolio — Initial Seed Data
-- Extracted from existing static portfolio files (index.html).
-- Run after supabase/schema.sql. Safe to re-run (uses ON CONFLICT DO NOTHING).
-- ============================================================================

-- 1. Profile
INSERT INTO public.profile (
  id,
  full_name,
  headline,
  subheadline,
  bio,
  availability_status,
  availability_text,
  location,
  resume_url,
  github_url,
  linkedin_url,
  twitter_url,
  email
) VALUES (
  '00000000-0000-4000-8000-000000000001',
  'Chirag Sedhai',
  'Software. Web. Applied AI.',
  'A curious mind. A builder at heart.',
  'I''m a Bachelor of Information Technology student at Himalayan WhiteHouse International College in Kathmandu, Nepal, learning by building. Across full-stack web applications, Java database tools, and Python machine learning & NLP models, my projects have built a practical foundation in software engineering. I''m seeking software development or Python/ML internship opportunities where I can contribute to real-world systems and keep growing as an engineer.',
  true,
  'Available for opportunities',
  'Kathmandu, Nepal',
  'assets/Chirag_Sedhai_Resume.pdf',
  'https://github.com/ChiragSed',
  'https://www.linkedin.com/in/chirag-sedhai/',
  NULL,
  'sedhaichirag12@gmail.com'
) ON CONFLICT (id) DO NOTHING;

-- 2. Experiences & Academic Timeline
INSERT INTO public.experiences (
  id,
  role,
  company,
  company_logo_url,
  location,
  employment_type,
  start_date,
  end_date,
  description,
  tech_tags,
  display_order
) VALUES
(
  '00000000-0000-4000-8000-000000000101',
  'Full-Stack & AI/ML Project Builder',
  'Independent / Open Source',
  NULL,
  'Kathmandu, Nepal',
  'Project Engineering',
  '2023',
  NULL,
  ARRAY[
    'Architected and shipped 8+ open-source software projects spanning full-stack web apps, applied machine learning, and relational database systems.',
    'Built Himalayan Guide AI using Random Forest matching and explainable recommendations across Nepal travel datasets in Python and Streamlit.',
    'Engineered a QR-enabled Gym Management & Attendance System with React, Node.js/Express, Firebase Auth, Cloud Firestore, and FCM push alerts.',
    'Benchmarked sequence-to-sequence English-to-Nepali Neural Machine Translation architectures (RNN and GRU) on the Tatoeba corpus.'
  ],
  ARRAY['React', 'Node.js', 'Python', 'scikit-learn', 'Firebase', 'MySQL', 'Java'],
  1
),
(
  '00000000-0000-4000-8000-000000000102',
  'Bachelor in Information Technology (BIT)',
  'Himalayan WhiteHouse International College',
  NULL,
  'Kathmandu, Nepal',
  'Education · Undergraduate',
  '2023',
  NULL,
  ARRAY[
    'Pursuing an undergraduate degree in Information Technology (expected graduation 2027) with strong focus on software architecture, databases, and applied AI.',
    'Applying core computer science fundamentals—OOP, relational database design, and data structures—across Java/JDBC, PHP/MySQL, and modern JS/Python builds.',
    'Currently exploring scalable full-stack architectures, deep learning for Nepali NLP, and algorithms.'
  ],
  ARRAY['Java', 'JDBC', 'MySQL', 'Python', 'Web Engineering', 'DSA'],
  2
),
(
  '00000000-0000-4000-8000-000000000103',
  'High School (Science & Technology)',
  'Higher Secondary Education Board',
  NULL,
  'Nepal',
  'Education',
  '2020',
  '2022',
  ARRAY[
    'Completed higher secondary studies in Science & Technology, building analytical foundations in mathematics, logic, and introductory programming.'
  ],
  ARRAY['Mathematics', 'Computer Science', 'Physics'],
  3
)
ON CONFLICT (id) DO NOTHING;

-- 3. Skills (All 29 skills from existing portfolio, organized cleanly)
INSERT INTO public.skills (id, name, category, icon_name, is_featured, display_order) VALUES
-- Languages & Core
('00000000-0000-4000-8000-000000000201', 'Python', 'Languages', 'Code2', true, 1),
('00000000-0000-4000-8000-000000000202', 'Java', 'Languages', 'Coffee', true, 2),
('00000000-0000-4000-8000-000000000203', 'JavaScript (ES6+)', 'Languages', 'FileCode', true, 3),
('00000000-0000-4000-8000-000000000204', 'PHP', 'Languages', 'Server', false, 4),
('00000000-0000-4000-8000-000000000205', 'SQL', 'Languages', 'Database', true, 5),
('00000000-0000-4000-8000-000000000206', 'C / C++', 'Languages', 'Cpu', false, 6),

-- Frontend
('00000000-0000-4000-8000-000000000207', 'React & Vite', 'Frontend', 'Atom', true, 7),
('00000000-0000-4000-8000-000000000208', 'HTML5', 'Frontend', 'Layout', false, 8),
('00000000-0000-4000-8000-000000000209', 'CSS3', 'Frontend', 'Palette', false, 9),

-- Backend
('00000000-0000-4000-8000-000000000210', 'Node.js', 'Backend', 'Terminal', true, 10),
('00000000-0000-4000-8000-000000000211', 'Express.js', 'Backend', 'Workflow', true, 11),
('00000000-0000-4000-8000-000000000212', 'REST APIs', 'Backend', 'Webhook', false, 12),

-- Databases & Cloud
('00000000-0000-4000-8000-000000000213', 'MySQL', 'Database & Cloud', 'Database', true, 13),
('00000000-0000-4000-8000-000000000214', 'Firebase Auth', 'Database & Cloud', 'ShieldCheck', false, 14),
('00000000-0000-4000-8000-000000000215', 'Cloud Firestore', 'Database & Cloud', 'Flame', true, 15),
('00000000-0000-4000-8000-000000000216', 'Firebase Cloud Messaging', 'Database & Cloud', 'Bell', false, 16),
('00000000-0000-4000-8000-000000000217', 'JDBC', 'Database & Cloud', 'Link2', false, 17),

-- AI / ML & Data Science
('00000000-0000-4000-8000-000000000218', 'Pandas & NumPy', 'AI / ML & NLP', 'Table2', true, 18),
('00000000-0000-4000-8000-000000000219', 'scikit-learn', 'AI / ML & NLP', 'BrainCircuit', true, 19),
('00000000-0000-4000-8000-000000000220', 'Streamlit', 'AI / ML & NLP', 'Sparkles', false, 20),
('00000000-0000-4000-8000-000000000221', 'Neural Machine Translation', 'AI / ML & NLP', 'Languages', false, 21),
('00000000-0000-4000-8000-000000000222', 'RNN & GRU (Seq2Seq)', 'AI / ML & NLP', 'Network', false, 22),
('00000000-0000-4000-8000-000000000223', 'Matplotlib & Seaborn', 'AI / ML & NLP', 'BarChart3', false, 23),

-- DevOps & Tools
('00000000-0000-4000-8000-000000000224', 'Git', 'DevOps & Tools', 'GitBranch', true, 24),
('00000000-0000-4000-8000-000000000225', 'GitHub', 'DevOps & Tools', 'Github', true, 25),
('00000000-0000-4000-8000-000000000226', 'VS Code', 'DevOps & Tools', 'Code', false, 26),
('00000000-0000-4000-8000-000000000227', 'NetBeans', 'DevOps & Tools', 'Boxes', false, 27),
('00000000-0000-4000-8000-000000000228', 'XAMPP', 'DevOps & Tools', 'HardDrive', false, 28),
('00000000-0000-4000-8000-000000000229', 'Vercel & Firebase Hosting', 'DevOps & Tools', 'Cloud', true, 29)
ON CONFLICT (id) DO NOTHING;

-- 4. Projects (All 8 projects from existing portfolio)
INSERT INTO public.projects (
  id,
  title,
  slug,
  short_description,
  full_details,
  thumbnail_url,
  live_url,
  github_url,
  category,
  tech_stack,
  featured,
  display_order
) VALUES
(
  '00000000-0000-4000-8000-000000000301',
  'Himalayan Guide AI',
  'himalayan-guide-ai',
  'AI/ML-based travel recommendation system for Nepal built on a custom destination dataset. Uses Random Forest matching with explainable recommendations across budget, activities, duration, difficulty, and season.',
  E'## Overview\n\n**Himalayan Guide AI** is an applied machine learning recommendation engine designed specifically around travel and trekking destinations across Nepal.\n\n## Key Capabilities\n\n- **Custom Destination Dataset**: Curated structured attributes for Nepali destinations including budget tier, trekking difficulty, ideal seasons, duration, and activity profiles.\n- **Random Forest Matching**: Trained a scikit-learn Random Forest model to score and rank destinations tailored to traveler constraints.\n- **Explainable Recommendations**: Surfaces transparent feature breakdowns explaining *why* each destination fits the user''s budget, season, and difficulty preferences.\n- **Interactive Streamlit UI**: Clean web interface enabling instant multi-factor filtering and live model inference.',
  NULL,
  NULL,
  'https://github.com/ChiragSed/HimalayanGuide-AI',
  'AI/ML',
  ARRAY['Python', 'scikit-learn', 'Pandas', 'Streamlit'],
  true,
  1
),
(
  '00000000-0000-4000-8000-000000000302',
  'Gym Management & Attendance System',
  'gym-management-attendance-system',
  'Full-stack gym platform with React/Vite, Express API, Firebase Auth, Cloud Firestore, and FCM push notifications. Features QR-code check-in/out validation, role-based dashboards, and automated expiry alerts.',
  E'## Overview\n\nA full-stack gym operations and member attendance platform engineered for real-time check-ins and automated membership lifecycle tracking.\n\n## Architecture & Features\n\n- **QR-Code Check-In / Check-Out**: Fast member verification via scannable QR codes validated against active Firestore membership records.\n- **Role-Based Dashboards**: Separate workflows for gym administrators, trainers, and members powered by Firebase Authentication.\n- **Automated Expiry Alerts**: Integrated Firebase Cloud Messaging (FCM) push notifications via an Express backend to alert members before plan expiration.\n- **Cloud Firestore Sync**: Real-time attendance logs and membership status updates across connected clients.',
  NULL,
  NULL,
  'https://github.com/ChiragSed/Gym-Management-module',
  'Full-Stack',
  ARRAY['React', 'Node.js', 'Express', 'Firebase', 'Firestore'],
  true,
  2
),
(
  '00000000-0000-4000-8000-000000000303',
  'English → Nepali Neural Machine Translation',
  'english-nepali-nmt',
  'Benchmarked four sequence-to-sequence NMT architectures (vanilla RNN and GRU encoder-decoder models) on the Tatoeba English–Nepali corpus with training pipelines and comparative evaluation reports.',
  E'## Overview\n\nAn end-to-end NLP research and engineering project exploring low-resource machine translation between English and Nepali.\n\n## Methodology\n\n- **Dataset Pipeline**: Preprocessed, tokenized, and aligned sentence pairs from the Tatoeba English–Nepali parallel corpus.\n- **Model Benchmarking**: Implemented and compared four encoder–decoder sequence-to-sequence architectures spanning vanilla RNN and GRU variants.\n- **Evaluation & Analysis**: Built reproducible training scripts and comparative evaluation reports analyzing convergence behavior and translation quality across model depths.',
  NULL,
  NULL,
  'https://github.com/ChiragSed/English-Nepali-NMT',
  'AI/ML',
  ARRAY['Python', 'Deep Learning', 'RNN / GRU', 'NLP'],
  true,
  3
),
(
  '00000000-0000-4000-8000-000000000304',
  'Hospital Management System',
  'hospital-management-system',
  'Full-stack hospital management platform with separate Admin, Doctor, and Patient dashboards. Supports appointment booking, lab tests, digital prescriptions, and Nepal-localized medical records.',
  E'## Overview\n\nA multi-role healthcare management web platform tailored for clinic and hospital workflows in Nepal.\n\n## Core Modules\n\n- **Three Dedicated Portals**: Role-isolated dashboards for Administrators, Doctors, and Patients.\n- **Appointment & Lab Workflows**: End-to-end scheduling, laboratory test tracking, and status updates.\n- **Digital Prescriptions**: Structured prescription generation linked to patient medical histories and Nepal-localized records in MySQL.',
  NULL,
  NULL,
  'https://github.com/ChiragSed/Hospital-Management-System',
  'Full-Stack',
  ARRAY['PHP', 'MySQL', 'JavaScript', 'HTML/CSS'],
  false,
  4
),
(
  '00000000-0000-4000-8000-000000000305',
  'Flight Management System',
  'flight-management-system',
  'Java and MySQL flight administration and booking system with role-based admin and customer access, flight scheduling, seat reservations, and relational persistence via JDBC.',
  E'## Overview\n\nDesktop-grade airline reservation and schedule administration system built with object-oriented Java and relational persistence.\n\n## Technical Highlights\n\n- **JDBC Persistence Layer**: Normalized MySQL schema accessed through parameterized JDBC queries.\n- **Role-Based Access**: Separate administrative flight scheduling tools and customer booking workflows.\n- **Seat Reservation Logic**: Real-time seat availability validation and booking confirmation records.',
  NULL,
  NULL,
  'https://github.com/ChiragSed/FlightManagementSystem',
  'Software',
  ARRAY['Java', 'MySQL', 'JDBC', 'OOP'],
  false,
  5
),
(
  '00000000-0000-4000-8000-000000000306',
  'Restaurant Management System',
  'restaurant-management-system',
  'Interactive restaurant ordering, menu browsing, and table billing web interface built with responsive layouts and client-side state logic.',
  E'## Overview\n\nA responsive web application streamlining restaurant menu exploration, order cart management, and table billing calculations.\n\n## Highlights\n\n- **Dynamic Menu & Cart State**: Real-time order item additions, quantity adjustments, and itemized bill summaries.\n- **Responsive Interface**: Clean layout crafted with semantic HTML5, modern CSS3, and modular vanilla JavaScript.',
  NULL,
  NULL,
  'https://github.com/ChiragSed/Restaurant-Management-System',
  'Frontend',
  ARRAY['HTML5', 'CSS3', 'JavaScript'],
  false,
  6
),
(
  '00000000-0000-4000-8000-000000000307',
  'SmartRoomFinder',
  'smart-room-finder',
  'Web application for discovering, filtering, and managing room listings and availability with an intuitive user interface.',
  E'## Overview\n\nA rental discovery interface built to simplify finding and filtering available rooms based on location, budget, and amenities.\n\n## Highlights\n\n- **Multi-Criteria Filtering**: Fast client-side filtering across price, room availability, and listing details.\n- **Clean Listing Management**: Intuitive cards and structured room views designed for quick comparison.',
  NULL,
  NULL,
  'https://github.com/ChiragSed/SmartRoomFinder',
  'Frontend',
  ARRAY['JavaScript', 'HTML/CSS', 'Web App'],
  false,
  7
),
(
  '00000000-0000-4000-8000-000000000308',
  'Bug Tracker',
  'bug-tracker',
  'Python issue-tracking tool for logging software defects, assigning priority levels, and monitoring resolution workflows.',
  E'## Overview\n\nA lightweight Python defect-tracking utility built around structured CRUD workflows for software issue triage.\n\n## Highlights\n\n- **Priority & Status Workflows**: Categorize bugs by severity, track open vs. resolved states, and update resolution notes.\n- **Clean CRUD Architecture**: Modular Python design focused on reliability and straightforward CLI/utility ergonomics.',
  NULL,
  NULL,
  'https://github.com/ChiragSed/Bug-tracker',
  'Software',
  ARRAY['Python', 'CRUD', 'Issue Tracking'],
  false,
  8
)
ON CONFLICT (id) DO NOTHING;
