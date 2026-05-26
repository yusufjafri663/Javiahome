// ============ Core Types ============

export type UserRole = 
  | 'super_admin' 
  | 'admin' 
  | 'sales' 
  | 'client' 
  | 'vendor' 
  | 'architect' 
  | 'factory_manager' 
  | 'finance';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

// ============ Model/Home Types ============

export type HomeCategory = 
  | 'studio-homes'
  | 'tiny-homes'
  | 'luxury-villas'
  | 'resort-cabins'
  | 'farm-houses'
  | 'container-homes'
  | 'office-pods'
  | 'cafes'
  | 'prefab-resorts'
  | 'smart-homes';

export interface HomeModel {
  id: string;
  name: string;
  slug: string;
  category: HomeCategory;
  tagline: string;
  description: string;
  heroImage: string;
  images: string[];
  videoUrl?: string;
  droneFootageUrl?: string;
  specifications: HomeSpecifications;
  features: string[];
  smartFeatures: string[];
  pricing: HomePricing;
  floorPlan?: string;
  walkthrough360Url?: string;
  arViewUrl?: string;
  isNew: boolean;
  isFeatured: boolean;
  status: 'active' | 'coming_soon' | 'discontinued';
  createdAt: string;
  updatedAt: string;
}

export interface HomeSpecifications {
  area: string;
  bedrooms: number;
  bathrooms: number;
  floors: number;
  structureType: string;
  deliveryTimeline: string;
  warranty: string;
  energyRating?: string;
  materials?: string[];
}

export interface HomePricing {
  startingPrice: number;
  currency: string;
  emiAvailable: boolean;
  emiStarting?: number;
  customizationExtra?: number;
}

// ============ Lead/CRM Types ============

export type LeadStatus = 
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'proposal_sent'
  | 'negotiation'
  | 'won'
  | 'lost';

export type LeadSource = 
  | 'website'
  | 'whatsapp'
  | 'referral'
  | 'social_media'
  | 'advertisement'
  | 'walk_in'
  | 'other';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: LeadSource;
  status: LeadStatus;
  assignedTo?: string;
  interestedModel?: string;
  budget?: number;
  location?: string;
  notes: string[];
  followUpDate?: string;
  score: number;
  createdAt: string;
  updatedAt: string;
}

// ============ Project Types ============

export type ProjectStatus = 
  | 'planning'
  | 'design'
  | 'manufacturing'
  | 'quality_check'
  | 'shipping'
  | 'installation'
  | 'completed';

export interface Project {
  id: string;
  clientId: string;
  modelId: string;
  name: string;
  status: ProjectStatus;
  progress: number;
  startDate: string;
  estimatedCompletion: string;
  actualCompletion?: string;
  totalAmount: number;
  paidAmount: number;
  timeline: ProjectTimeline[];
  documents: ProjectDocument[];
  photos: string[];
}

export interface ProjectTimeline {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'in_progress' | 'upcoming';
  date: string;
  photos?: string[];
}

export interface ProjectDocument {
  id: string;
  name: string;
  type: 'agreement' | 'invoice' | 'blueprint' | 'approval' | 'other';
  url: string;
  uploadedAt: string;
}

// ============ Vendor Types ============

export interface Vendor {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  category: string;
  materials: string[];
  rating: number;
  isActive: boolean;
  totalOrders: number;
  pendingPayment: number;
}

export interface VendorOrder {
  id: string;
  vendorId: string;
  projectId: string;
  materials: OrderMaterial[];
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: number;
  orderDate: string;
  deliveryDate?: string;
}

export interface OrderMaterial {
  name: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
}

// ============ Blog/Content Types ============

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: string;
  category: string;
  tags: string[];
  publishedAt?: string;
  status: 'draft' | 'published' | 'archived';
  seo: SEOData;
  views: number;
}

export interface SEOData {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  ogImage?: string;
  canonicalUrl?: string;
  schema?: object;
}

// ============ Analytics Types ============

export interface AnalyticsData {
  totalLeads: number;
  totalProjects: number;
  totalRevenue: number;
  conversionRate: number;
  monthlyLeads: { month: string; count: number }[];
  monthlyRevenue: { month: string; amount: number }[];
  leadsBySource: { source: string; count: number }[];
  topModels: { model: string; inquiries: number }[];
}

// ============ Notification Types ============

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  actionUrl?: string;
  createdAt: string;
}

// ============ Testimonial Types ============

export interface Testimonial {
  id: string;
  clientName: string;
  clientLocation: string;
  clientAvatar?: string;
  modelPurchased: string;
  rating: number;
  review: string;
  images?: string[];
  videoUrl?: string;
  isFeatured: boolean;
  publishedAt: string;
}

// ============ FAQ Types ============

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  isPublished: boolean;
}

// ============ Inquiry Types ============

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  modelInterest?: string;
  status: 'new' | 'in_progress' | 'resolved' | 'closed';
  assignedTo?: string;
  createdAt: string;
}
