ALTER TABLE projects ADD COLUMN image_urls text[] DEFAULT '{}';
ALTER TABLE experience ADD COLUMN image_urls text[] DEFAULT '{}';
