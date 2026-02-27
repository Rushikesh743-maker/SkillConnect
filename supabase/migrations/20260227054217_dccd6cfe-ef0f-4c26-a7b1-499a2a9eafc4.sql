
-- Drop all existing RESTRICTIVE policies and recreate as PERMISSIVE

-- profiles
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;

CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- resumes
DROP POLICY IF EXISTS "Users can view their own resumes" ON public.resumes;
DROP POLICY IF EXISTS "Users can insert their own resumes" ON public.resumes;
DROP POLICY IF EXISTS "Users can delete their own resumes" ON public.resumes;

CREATE POLICY "Users can view their own resumes" ON public.resumes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own resumes" ON public.resumes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete their own resumes" ON public.resumes FOR DELETE USING (auth.uid() = user_id);

-- skill_tests
DROP POLICY IF EXISTS "Users can view their own skill tests" ON public.skill_tests;
DROP POLICY IF EXISTS "Users can insert their own skill tests" ON public.skill_tests;

CREATE POLICY "Users can view their own skill tests" ON public.skill_tests FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own skill tests" ON public.skill_tests FOR INSERT WITH CHECK (auth.uid() = user_id);

-- learning_progress
DROP POLICY IF EXISTS "Users can view their own progress" ON public.learning_progress;
DROP POLICY IF EXISTS "Users can insert their own progress" ON public.learning_progress;
DROP POLICY IF EXISTS "Users can update their own progress" ON public.learning_progress;

CREATE POLICY "Users can view their own progress" ON public.learning_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own progress" ON public.learning_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own progress" ON public.learning_progress FOR UPDATE USING (auth.uid() = user_id);

-- ai_recommendations
DROP POLICY IF EXISTS "Users can view their own recommendations" ON public.ai_recommendations;
DROP POLICY IF EXISTS "Users can insert their own recommendations" ON public.ai_recommendations;

CREATE POLICY "Users can view their own recommendations" ON public.ai_recommendations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own recommendations" ON public.ai_recommendations FOR INSERT WITH CHECK (auth.uid() = user_id);

-- saved_colleges
DROP POLICY IF EXISTS "Users can view their saved colleges" ON public.saved_colleges;
DROP POLICY IF EXISTS "Users can insert saved colleges" ON public.saved_colleges;
DROP POLICY IF EXISTS "Users can delete saved colleges" ON public.saved_colleges;

CREATE POLICY "Users can view their saved colleges" ON public.saved_colleges FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert saved colleges" ON public.saved_colleges FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete saved colleges" ON public.saved_colleges FOR DELETE USING (auth.uid() = user_id);

-- saved_videos
DROP POLICY IF EXISTS "Users can view their saved videos" ON public.saved_videos;
DROP POLICY IF EXISTS "Users can insert saved videos" ON public.saved_videos;
DROP POLICY IF EXISTS "Users can delete saved videos" ON public.saved_videos;

CREATE POLICY "Users can view their saved videos" ON public.saved_videos FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert saved videos" ON public.saved_videos FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete saved videos" ON public.saved_videos FOR DELETE USING (auth.uid() = user_id);

-- Recreate the trigger for auto-creating profiles on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Recreate updated_at triggers
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_learning_progress_updated_at ON public.learning_progress;
CREATE TRIGGER update_learning_progress_updated_at
  BEFORE UPDATE ON public.learning_progress
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
