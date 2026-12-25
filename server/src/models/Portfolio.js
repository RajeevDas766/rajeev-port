import mongoose from 'mongoose';

const statSchema = new mongoose.Schema(
  {
    value: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    tone: { type: String, enum: ['primary', 'secondary'], default: 'primary' },
  },
  { _id: false }
);

const linkSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
    isPlaceholder: { type: Boolean, default: false },
  },
  { _id: false }
);

const skillItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    tone: { type: String, enum: ['primary', 'secondary', 'neutral'], default: 'neutral' },
  },
  { _id: false }
);

const skillGroupSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    icon: { type: String, required: true, trim: true },
    iconTone: { type: String, enum: ['primary', 'secondary'], default: 'primary' },
    elevated: { type: Boolean, default: false },
    items: [skillItemSchema],
  },
  { _id: false }
);

const stackItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    layer: { type: String, enum: ['frontend', 'backend', 'data'], required: true },
    name: { type: String, required: true, trim: true },
    badge: { type: String, required: true, trim: true },
    badgeTone: { type: String, enum: ['primary', 'secondary', 'neutral'], default: 'neutral' },
    proficiency: { type: Number, required: true, min: 0, max: 100 },
    barTone: { type: String, enum: ['primary', 'secondary'], default: 'primary' },
    description: { type: String, required: true, trim: true },
    usedIn: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    stack: { type: String, enum: ['mern', 'nextjs', 'mean'], required: true },
    eyebrow: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    badge: { type: String, trim: true },
    badgeTone: { type: String, enum: ['primary', 'neutral'], default: 'neutral' },
    description: { type: String, required: true, trim: true },
    architecture: { type: String, required: true, trim: true },
    stackSummary: { type: String, required: true, trim: true },
    featured: { type: Boolean, default: false },
    strongBorder: { type: Boolean, default: false },
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    dateTone: { type: String, enum: ['primary', 'neutral'], default: 'neutral' },
    elevated: { type: Boolean, default: false },
    icon: { type: String, default: null },
    iconTone: { type: String, enum: ['primary', 'secondary'], default: 'primary' },
    description: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const degreeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, required: true, trim: true },
    badge: { type: String, required: true, trim: true },
    borderedBadge: { type: Boolean, default: false },
  },
  { _id: false }
);

const schoolSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    meta: { type: String, required: true, trim: true },
    tone: { type: String, enum: ['primary', 'neutral'], default: 'neutral' },
  },
  { _id: false }
);

const portfolioSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, default: 'rajeev-das' },
    profile: {
      initials: { type: String, required: true },
      name: { type: String, required: true },
      role: { type: String, required: true },
      location: { type: String, required: true },
      fullLocation: { type: String, required: true },
      availability: { type: String, required: true },
      headline: { type: String, required: true },
      bio: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      phoneHref: { type: String, required: true },
      stats: [statSchema],
      quickLinks: [linkSchema],
    },
    skillGroups: [skillGroupSchema],
    stackBreakdown: [stackItemSchema],
    projects: [projectSchema],
    experienceAndCerts: [experienceSchema],
    educationDegrees: [degreeSchema],
    educationSchools: [schoolSchema],
  },
  { timestamps: true }
);

export const Portfolio = mongoose.model('Portfolio', portfolioSchema);
