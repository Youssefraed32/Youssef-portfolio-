-- ============================================================
-- 002_portfolio_content.sql
-- Portfolio content tables with RLS and seed data
-- ============================================================

-- ─── hero ────────────────────────────────────────────────────
CREATE TABLE hero (
  id            int PRIMARY KEY DEFAULT 1,
  name          text NOT NULL,
  tagline       text NOT NULL,
  subtitle      text NOT NULL,
  profile_image text,
  cv_url        text,
  updated_at    timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE hero ENABLE ROW LEVEL SECURITY;

CREATE POLICY "hero_public_select"
  ON hero FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "hero_auth_all"
  ON hero FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ─── about ───────────────────────────────────────────────────
CREATE TABLE about (
  id            int PRIMARY KEY DEFAULT 1,
  bio           text NOT NULL,
  profile_image text,
  updated_at    timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE about ENABLE ROW LEVEL SECURITY;

CREATE POLICY "about_public_select"
  ON about FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "about_auth_all"
  ON about FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ─── statement ───────────────────────────────────────────────
CREATE TABLE statement (
  id         int PRIMARY KEY DEFAULT 1,
  content    text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE statement ENABLE ROW LEVEL SECURITY;

CREATE POLICY "statement_public_select"
  ON statement FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "statement_auth_all"
  ON statement FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ─── projects ────────────────────────────────────────────────
CREATE TABLE projects (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title         text NOT NULL,
  description   text NOT NULL,
  tags          text[],
  image_url     text,
  live_url      text,
  github_url    text,
  display_order int NOT NULL DEFAULT 0,
  created_at    timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "projects_public_select"
  ON projects FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "projects_auth_all"
  ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ─── experience ──────────────────────────────────────────────
CREATE TABLE experience (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company       text NOT NULL,
  role          text NOT NULL,
  start_date    text,
  end_date      text,
  description   text NOT NULL,
  logo_url      text,
  display_order int NOT NULL DEFAULT 0
);

ALTER TABLE experience ENABLE ROW LEVEL SECURITY;

CREATE POLICY "experience_public_select"
  ON experience FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "experience_auth_all"
  ON experience FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ─── education ───────────────────────────────────────────────
CREATE TABLE education (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  institution   text NOT NULL,
  degree        text NOT NULL,
  field         text,
  start_year    int,
  end_year      int,
  logo_url      text,
  display_order int NOT NULL DEFAULT 0
);

ALTER TABLE education ENABLE ROW LEVEL SECURITY;

CREATE POLICY "education_public_select"
  ON education FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "education_auth_all"
  ON education FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ─── skills ──────────────────────────────────────────────────
CREATE TABLE skills (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,
  category      text,
  icon_url      text,
  display_order int NOT NULL DEFAULT 0
);

ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "skills_public_select"
  ON skills FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "skills_auth_all"
  ON skills FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ─── certifications ──────────────────────────────────────────
CREATE TABLE certifications (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,
  issuer        text NOT NULL,
  issued_date   text,
  image_url     text,
  cert_url      text,
  display_order int NOT NULL DEFAULT 0
);

ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "certifications_public_select"
  ON certifications FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "certifications_auth_all"
  ON certifications FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ─── contact ─────────────────────────────────────────────────
CREATE TABLE contact (
  id         int PRIMARY KEY DEFAULT 1,
  email      text NOT NULL,
  linkedin   text,
  github     text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact ENABLE ROW LEVEL SECURITY;

CREATE POLICY "contact_public_select"
  ON contact FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "contact_auth_all"
  ON contact FOR ALL TO authenticated USING (true) WITH CHECK (true);


-- ============================================================
-- SEED DATA
-- ============================================================

-- hero
INSERT INTO hero (id, name, tagline, subtitle, profile_image, cv_url)
VALUES (
  1,
  'Youssef Raed',
  'I am not just building projects. I am building connections, experiences, and moments that leave an impact.',
  'International Business Management Student / Digital Strategy & Leadership',
  NULL,
  NULL
);

-- about
INSERT INTO about (id, bio, profile_image)
VALUES (
  1,
  'I am a 21 year old International Business Management student, currently studying at the International School of Management in Stuttgart, with an exchange semester at Dublin Business School.

My journey across Belgium, Qatar, Ireland, and Germany shaped the way I see the world. It taught me how to adapt, understand different perspectives, and build genuine connections with people from different backgrounds.

I speak French, English, and Arabic, and I am continuing to improve my German. For me, communication goes beyond language. It is about clarity, trust, and the ability to connect with people in any environment.

What drives me goes beyond academics. I am drawn to situations where I can create something meaningful and take responsibility. Whether through projects, communication, or real interactions, I focus on building experiences that bring people together and leave a lasting impression.

Over time, I understood something that stayed with me. People may not always remember what you did, but they will remember how you made them feel, how you worked with them, and how you carried yourself.

That is the standard I hold myself to in every environment I step into.',
  '/assets/images/personal-photo.jpg'
);

-- statement
INSERT INTO statement (id, content)
VALUES (
  1,
  '"I want to create something people carry with them, something that stays with them and echoes even after everything else fades"

Driven to create impact through business thinking, digital strategy, and real-world execution'
);

-- projects
INSERT INTO projects (title, description, tags, image_url, live_url, github_url, display_order)
VALUES (
  'YouSafe',
  'This isn''t just an idea for me, it''s personal. My mother lives with a disability, and growing up around that shaped how I see the world, the small obstacles, the uncertainty, and the strength it takes to deal with them every day.

I built YouSafe to make moving through a city easier and more predictable. It highlights accessible routes, key locations, and essential places so people can navigate with more confidence.

Today, the platform includes over 163 accessible locations across Dublin. I''ve also tested it with students to understand real usage and improve the experience based on how people actually interact with it.

This is just the start. The goal is to expand city by city, building something useful, practical, and consistent. For me, impact is about steady progress, making everyday life a bit easier for the people who need it most.',
  ARRAY['Digital', 'Accessibility', 'Platform', 'Web'],
  '/assets/images/yousafe-homepage.jpg',
  'https://yousafe.ie',
  NULL,
  1
);

-- experience
INSERT INTO experience (company, role, start_date, end_date, description, logo_url, display_order)
VALUES
  (
    'YouSafe — Dublin',
    'Project Founder',
    '2026',
    NULL,
    'Developed it based on real needs, with feedback from people who tested it
Mapped more than 163 accessible locations, focusing on everyday usability
Built with a long-term vision to expand across cities in Ireland
This project is personal to me. Growing up with my mother shaped the way I see these challenges and drove me to create something that can genuinely make daily life easier for others',
    '/assets/images/yousafe-websitescreenshots.jpg',
    1
  ),
  (
    'Content Creation & Media (International)',
    'Collaborator',
    '2023',
    NULL,
    'Travelled across multiple countries and attended different events, building real connections with people along the way
Learned how to engage people, create ideas that can go viral, and understand how social media actually works
Learned to adapt to different places and people, becoming comfortable in new environments and finding ways to connect wherever I go',
    '/assets/images/media-events.jpg',
    2
  ),
  (
    'Leadership through connection',
    'Collaborator',
    '2023',
    NULL,
    'Among all the events I attended across Europe and Qatar, this is the one that stayed with me
I joined a football summer camp with Ferjani Safi to make the last day special for the kids, but it became much more than that
From the moment we arrived, the welcome felt warm and genuine, like we were not just visitors, but part of something real
With the kids, the connection happened naturally, through simple moments, conversations, and laughter
There was a kind of trust and energy in those moments that you simply cannot fake
That day made me realize that leadership is not about doing the most, but about how you show up, how you treat people, and what you leave behind',
    '/assets/images/media-events-3.jpg',
    3
  ),
  (
    'International Collaborations & Negotiation',
    'Building Connections Across Borders',
    NULL,
    NULL,
    'Managed English-speaking partnerships across different environments, learning how to build trust with people I had never met before
Faced real conversations where I had to listen carefully, adapt, and understand different points of view to move things forward
Developed my communication and negotiation skills through experience, not just theory, by being in situations where every word and reaction mattered
Built relationships with people from different backgrounds, learning how to connect beyond language and find common ground
Over time, I understood that communication is not just about speaking well. It is about understanding people, reading the moment, and creating a sense of trust
These experiences showed me that strong relationships are not built quickly. They are built through consistency, respect, and the ability to truly understand the person in front of you',
    NULL,
    4
  ),
  (
    'THIMUN — The Hague & Singapore',
    'Delegate — Australia & Panama',
    '2018',
    '2020',
    'Represented different countries in Model United Nations conferences, stepping into discussions on real global issues and learning how to express ideas with clarity
Took part in debates where I had to think on the spot, listen carefully to others, and respond in front of people from different backgrounds
Learned to speak in front of large audiences, presenting and defending ideas in a room full of delegates, which pushed me to grow in confidence and presence
Experienced first-hand that diplomacy is not only about speaking, but about understanding others, respecting different perspectives, and finding common ground
Over time, I realized that being heard is not about speaking the most, but about knowing when to speak, how to express your ideas, and how to carry yourself with confidence
This experience showed me that leadership in international environments is not about having all the answers, but about how you think, how you communicate, and how you bring people together',
    '/assets/images/thimun-conference.jpg',
    5
  ),
  (
    'Experience Highlight — Jahorina Camp',
    'Growth Through Challenge',
    '2017',
    NULL,
    'In the summer of 2018, basketball was more than a sport for me, it was something I cared about deeply, which pushed me to join a camp in Jahorina, Bosnia
From the start, I knew it would be different, a new country, the mountains, and an environment far from everything I was used to
The days were tough, we walked more than 16 kilometers every morning, lived in a small motel with very little comfort, and had to adapt quickly
The food was local and limited, with very little variety, which made the experience even more challenging
We only had our phones for 30 minutes a day, which meant we had to be fully present and connect with everyone around us
On the court, we competed with players who had been playing basketball for years, and at times, it felt overwhelming
At the beginning, it was hard, but I knew I had to go through it
Day by day, something started to change, I kept showing up, even when I was tired, and slowly I began to find my rhythm
I started opening up, connecting with others, and building real friendships through shared struggles and moments
In that environment, I understood that leadership is not about being the loudest, but about staying present, pushing through, and being there for others
By the end, I was not the same person, I had grown mentally and physically, and found my place in something that once felt unfamiliar
That experience stayed with me, it showed me that leadership is not about comfort, but about how you respond when things are hard and how you keep moving forward',
    '/assets/images/media-events-5.jpg',
    6
  );

-- education
INSERT INTO education (institution, degree, field, start_year, end_year, logo_url, display_order)
VALUES
  (
    'International School of Management',
    'Bachelor in International Business Management',
    'International Business Management',
    NULL,
    NULL,
    NULL,
    1
  ),
  (
    'Dublin Business School',
    'Exchange Semester',
    'International Management Practice & Leadership, Digital Marketing, Business Context & Organization, Digital Content Creation, Marketing Essentials',
    2026,
    2026,
    NULL,
    2
  );

-- skills
INSERT INTO skills (name, category, icon_url, display_order)
VALUES
  ('Speaking with confidence and presence',              'Communication',  NULL, 1),
  ('Leading and contributing within a team',             'Leadership',     NULL, 2),
  ('Solving problems and thinking under pressure',       'Critical Thinking', NULL, 3),
  ('Understanding digital strategy and how it creates impact', 'Digital',  NULL, 4),
  ('Creating content that connects with people',         'Digital',        NULL, 5),
  ('Communicating clearly and handling real conversations', 'Communication', NULL, 6),
  ('Adapting to different cultures and environments',    'Adaptability',   NULL, 7),
  ('Building genuine relationships and strong networks', 'Networking',     NULL, 8);

-- certifications
INSERT INTO certifications (name, issuer, issued_date, image_url, cert_url, display_order)
VALUES
  (
    'Media Speaking & Journalism Course',
    'Wael Habal — Media Professional, Arabic Voice of Google Maps, SOVAS Ambassador (2021)',
    NULL,
    '/assets/images/certificate.jpg',
    NULL,
    1
  ),
  (
    'Visual Storytelling & Media Production',
    'Ammar Al-Tarzi',
    NULL,
    '/assets/images/certificate-2.jpg',
    NULL,
    2
  );

-- contact
INSERT INTO contact (id, email, linkedin, github)
VALUES (
  1,
  'youssefraed32@gmail.com',
  NULL,
  NULL
);
