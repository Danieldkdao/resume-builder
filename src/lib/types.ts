export type Resume = {
  personalInfo: PersonalInfo,
  _id: string;
  userId: string;
  title: string;
  public: boolean;
  professionalSummary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  template: Template;
  accentColor: AccentColor;
  projects: Project[];
  updatedAt: Date;
  createdAt: Date;
}

export type PersonalInfo = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  profession: string;
  image: string | null;
}

export type Experience = {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  isCurrent: boolean;
  _id?: string;
}

export type Education = {
  institution: string;
  degree: string;
  field: string;
  graduationDate: string;
  gpa: string;
  _id?: string;
}

export type Project = {
  name: string;
  type: string;
  description: string;
  _id?: string;
}

export type Template = "minimal-image" | "classic" | "modern" | "minimal";

export type AccentColor =
  | "#3B82F6"
  | "#6366F1"
  | "#8B5CF6"
  | "#10B981"
  | "#EF4444"
  | "#F97316"
  | "#14B8A6"
  | "#EC4899"
  | "#6B7280"
  | "#1F2937";