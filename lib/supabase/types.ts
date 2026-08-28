// Minimal typed shape of the Supabase schema (see supabase/schema.sql).
export type Lead = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  service_interested: string | null;
  message: string | null;
  source_page: string | null;
  created_at: string;
};

export type NewsletterSubscriber = {
  id: string;
  email: string;
  subscribed_at: string;
  source: string | null;
};

export type ToolUsage = {
  id: string;
  tool_slug: string;
  session_id: string;
  email: string | null;
  input_summary: string | null;
  created_at: string;
};

export type CaseStudy = {
  id: string;
  slug: string;
  client_name: string;
  industry: string;
  headline_metric: string;
  challenge: string;
  what_we_did: string;
  results_data: { label: string; value: string }[] | null;
  quote: string | null;
  quote_author: string | null;
  quote_role: string | null;
  published: boolean;
  created_at: string;
  // Optional portfolio fields (present on seed content; nullable in Supabase).
  category?: "Marketing" | "Technical";
  country?: string;
  url?: string | null;
  scope_of_work?: string[];
  results_narrative?: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover_image_url: string | null;
  author_name: string;
  author_avatar_url: string | null;
  content: string;
  read_time_minutes: number;
  published: boolean;
  published_at: string;
};

export type Meeting = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  selected_slot: string;
  status: string;
  created_at: string;
};
