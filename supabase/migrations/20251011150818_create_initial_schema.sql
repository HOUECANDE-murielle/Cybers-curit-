/*
  # Schéma Initial - Application de Gestion

  1. Nouvelles Tables
    - `profiles`
      - `id` (uuid, clé primaire, référence auth.users)
      - `email` (text)
      - `full_name` (text)
      - `avatar_url` (text, optionnel)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `campaigns`
      - `id` (uuid, clé primaire)
      - `name` (text)
      - `description` (text)
      - `budget` (numeric)
      - `spent` (numeric)
      - `start_date` (date)
      - `end_date` (date)
      - `status` (text)
      - `user_id` (uuid, référence profiles)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `reports`
      - `id` (uuid, clé primaire)
      - `title` (text)
      - `type` (text)
      - `data` (jsonb)
      - `period_start` (date)
      - `period_end` (date)
      - `user_id` (uuid, référence profiles)
      - `created_at` (timestamp)
    
    - `employees`
      - `id` (uuid, clé primaire)
      - `first_name` (text)
      - `last_name` (text)
      - `email` (text, unique)
      - `position` (text)
      - `department` (text)
      - `salary` (numeric)
      - `hire_date` (date)
      - `user_id` (uuid, référence profiles)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Sécurité
    - Activer RLS sur toutes les tables
    - Politiques pour que les utilisateurs authentifiés puissent gérer leurs propres données
    
  3. Notes Importantes
    - Toutes les tables ont des timestamps pour l'audit
    - Les relations sont établies via user_id pour l'isolation des données
    - Les valeurs par défaut sont définies pour éviter les erreurs
*/

-- Table des profils utilisateurs
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text DEFAULT '',
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Table des campagnes
CREATE TABLE IF NOT EXISTS campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  budget numeric DEFAULT 0,
  spent numeric DEFAULT 0,
  start_date date DEFAULT CURRENT_DATE,
  end_date date,
  status text DEFAULT 'active',
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own campaigns"
  ON campaigns FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own campaigns"
  ON campaigns FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own campaigns"
  ON campaigns FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own campaigns"
  ON campaigns FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Table des rapports
CREATE TABLE IF NOT EXISTS reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  type text NOT NULL,
  data jsonb DEFAULT '{}'::jsonb,
  period_start date DEFAULT CURRENT_DATE,
  period_end date DEFAULT CURRENT_DATE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own reports"
  ON reports FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own reports"
  ON reports FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reports"
  ON reports FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reports"
  ON reports FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Table des employés
CREATE TABLE IF NOT EXISTS employees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL UNIQUE,
  position text DEFAULT '',
  department text DEFAULT '',
  salary numeric DEFAULT 0,
  hire_date date DEFAULT CURRENT_DATE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE employees ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own employees"
  ON employees FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own employees"
  ON employees FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own employees"
  ON employees FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own employees"
  ON employees FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);