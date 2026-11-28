export type JobFormState = {
  errors: Record<string, string>;
  message?: string;
};

export type JobFormDefaults = {
  id?: number;
  title?: string;
  slug?: string;
  location?: string;
  sector?: string;
  employmentType?: string;
  salaryRange?: string | null;
  summary?: string;
  description?: string;
  responsibilities?: string[];
  requirements?: string[];
  published?: boolean;
};
