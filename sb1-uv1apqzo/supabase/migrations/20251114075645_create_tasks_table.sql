/*
  # Create tasks table

  1. New Tables
    - `tasks`
      - `id` (uuid, primary key) - Unique identifier for each task
      - `title` (text, not null) - Title of the task
      - `description` (text) - Detailed description of the task
      - `created_at` (timestamptz) - Timestamp when task was created
      - `updated_at` (timestamptz) - Timestamp when task was last updated
  
  2. Security
    - Enable RLS on `tasks` table
    - Add policy for public read access (anyone can view tasks)
    - Add policy for public insert access (anyone can create tasks)
    - Add policy for public update access (anyone can update tasks)
    - Add policy for public delete access (anyone can delete tasks)
  
  3. Notes
    - This is a simple demo app without authentication
    - All operations are publicly accessible
    - In production, these policies should be restricted to authenticated users
*/

CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view tasks"
  ON tasks
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can create tasks"
  ON tasks
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can update tasks"
  ON tasks
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete tasks"
  ON tasks
  FOR DELETE
  TO anon
  USING (true);