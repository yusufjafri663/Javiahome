export const homeCategories = [
  { id: 'studio-homes', name: 'Studio Homes', description: 'Compact luxury for modern living', icon: '🏠', count: 6 },
  { id: 'tiny-homes', name: 'Tiny Homes', description: 'Minimalist perfection under 500 sqft', icon: '🏡', count: 8 },
  { id: 'luxury-villas', name: 'Luxury Villas', description: 'Grand living redefined', icon: '🏛️', count: 5 },
  { id: 'resort-cabins', name: 'Resort Cabins', description: 'Escape into nature with comfort', icon: '🏕️', count: 7 },
  { id: 'farm-houses', name: 'Farm Houses', description: 'Rural elegance meets modern design', icon: '🌾', count: 4 },
  { id: 'container-homes', name: 'Container Homes', description: 'Sustainable industrial chic', icon: '📦', count: 6 },
  { id: 'office-pods', name: 'Office Pods', description: 'Your private workspace sanctuary', icon: '💼', count: 5 },
  { id: 'cafes', name: 'Cafes', description: 'Commercial spaces with character', icon: '☕', count: 4 },
  { id: 'prefab-resorts', name: 'Prefab Resorts', description: 'Hospitality infrastructure ready', icon: '🏨', count: 3 },
  { id: 'smart-homes', name: 'Smart Homes', description: 'AI-powered intelligent living', icon: '🤖', count: 5 },
];

export const featuredModels = [
  {
    id: '1', name: 'Aurora', slug: 'aurora', category: 'luxury-villas',
    tagline: 'Where Light Meets Luxury',
    description: 'Our flagship luxury villa with floor-to-ceiling glass, cantilevered design, and smart home technology.',
    specifications: { area: '3,500 sqft', bedrooms: 4, bathrooms: 4, deliveryTimeline: '12-16 weeks', warranty: '25 years', energyRating: 'A++' },
    features: ['Infinity Pool', 'Rooftop Terrace', 'Home Theater', 'Wine Cellar', 'Smart Parking'],
    smartFeatures: ['AI Climate Control', 'Voice Systems', 'Security AI', 'Energy Management'],
    pricing: { startingPrice: 15000000, emiStarting: 125000 },
    isNew: true, isFeatured: true,
  },
  {
    id: '2', name: 'Zenith', slug: 'zenith', category: 'smart-homes',
    tagline: 'Intelligence Built In',
    description: 'The pinnacle of smart living. Every surface enhanced by AI-driven technology that adapts to your lifestyle.',
    specifications: { area: '2,200 sqft', bedrooms: 3, bathrooms: 3, deliveryTimeline: '10-14 weeks', warranty: '20 years', energyRating: 'A+' },
    features: ['Solar Integration', 'Rainwater Harvesting', 'EV Charging', 'Green Wall'],
    smartFeatures: ['Full Home AI', 'Predictive Maintenance', 'Health Monitoring', 'Smart Kitchen'],
    pricing: { startingPrice: 8500000, emiStarting: 71000 },
    isNew: true, isFeatured: true,
  },
  {
    id: '3', name: 'Nomad', slug: 'nomad', category: 'tiny-homes',
    tagline: 'Freedom In Every Square Foot',
    description: 'Luxury has no size requirement. 400 sqft of ingenious storage, premium finishes, and smart integration.',
    specifications: { area: '400 sqft', bedrooms: 1, bathrooms: 1, deliveryTimeline: '4-6 weeks', warranty: '15 years', energyRating: 'A' },
    features: ['Murphy Bed', 'Convertible Dining', 'Rooftop Deck', 'Outdoor Shower'],
    smartFeatures: ['Smart Lighting', 'Climate Control', 'Security System'],
    pricing: { startingPrice: 1800000, emiStarting: 15000 },
    isNew: false, isFeatured: true,
  },
  {
    id: '4', name: 'Horizon', slug: 'horizon', category: 'resort-cabins',
    tagline: 'Where Nature Meets Architecture',
    description: 'Seamlessly blends with natural surroundings while providing 5-star resort comfort.',
    specifications: { area: '800 sqft', bedrooms: 2, bathrooms: 2, deliveryTimeline: '6-8 weeks', warranty: '20 years', energyRating: 'A+' },
    features: ['Panoramic Windows', 'Hot Tub', 'Fire Pit', 'Outdoor Deck'],
    smartFeatures: ['Guest Management', 'Automated Check-in', 'Mood Lighting'],
    pricing: { startingPrice: 4500000, emiStarting: 37500 },
    isNew: false, isFeatured: true,
  },
  {
    id: '5', name: 'Vertex', slug: 'vertex', category: 'office-pods',
    tagline: 'Your Private Productivity Space',
    description: 'Acoustically isolated, climate-controlled workspace for peak productivity.',
    specifications: { area: '150 sqft', bedrooms: 0, bathrooms: 0, deliveryTimeline: '2-3 weeks', warranty: '10 years', energyRating: 'A' },
    features: ['Acoustic Isolation', 'Standing Desk', 'Video Wall', 'Plant Wall'],
    smartFeatures: ['Focus Mode Lighting', 'Air Quality Monitor', 'Noise Cancellation'],
    pricing: { startingPrice: 850000, emiStarting: 7100 },
    isNew: true, isFeatured: true,
  },
  {
    id: '6', name: 'Terra', slug: 'terra', category: 'farm-houses',
    tagline: 'Rooted In Tradition, Built For Tomorrow',
    description: 'Combines rustic charm with cutting-edge sustainability for agricultural estates.',
    specifications: { area: '2,800 sqft', bedrooms: 4, bathrooms: 3, deliveryTimeline: '14-18 weeks', warranty: '25 years', energyRating: 'A++' },
    features: ['Wraparound Veranda', 'Kitchen Garden', 'Workshop', 'Guest Suite'],
    smartFeatures: ['Farm Monitoring', 'Irrigation Control', 'Weather Station'],
    pricing: { startingPrice: 12000000, emiStarting: 100000 },
    isNew: false, isFeatured: true,
  },
];

export const processSteps = [
  { step: 1, title: 'Consultation', description: 'Share your vision. We understand your needs, budget, and timeline.', duration: '1-2 days', icon: '💬' },
  { step: 2, title: 'Design & Customize', description: 'Architects create your personalized design with our 3D configurator.', duration: '1-2 weeks', icon: '✏️' },
  { step: 3, title: 'Engineering', description: 'Structural engineering, MEP planning, and detailed blueprints prepared.', duration: '1-2 weeks', icon: '📐' },
  { step: 4, title: 'Manufacturing', description: 'Home modules built in our climate-controlled factory with quality checks.', duration: '4-12 weeks', icon: '🏭' },
  { step: 5, title: 'Quality Assurance', description: 'Every module undergoes 200+ quality checkpoints before leaving our facility.', duration: '3-5 days', icon: '✅' },
  { step: 6, title: 'Transportation', description: 'Modules carefully transported to your site with GPS tracking.', duration: '1-3 days', icon: '🚛' },
  { step: 7, title: 'Installation', description: 'On-site assembly by our expert team. Your home comes together in days.', duration: '3-7 days', icon: '🔧' },
  { step: 8, title: 'Handover', description: 'Final inspection, smart home setup, documentation, and keys.', duration: '1 day', icon: '🔑' },
];

export const testimonials = [
  { id: '1', clientName: 'Rajesh Sharma', clientLocation: 'Bangalore', modelPurchased: 'Aurora Villa', rating: 5, review: 'Javea Home transformed our dream into reality in just 14 weeks. The quality is extraordinary.' },
  { id: '2', clientName: 'Priya & Arjun Nair', clientLocation: 'Kerala', modelPurchased: 'Horizon Cabin', rating: 5, review: 'A stunning cabin that blends perfectly with the landscape. Incredibly fast construction.' },
  { id: '3', clientName: 'Vikram Malhotra', clientLocation: 'Gurgaon', modelPurchased: 'Vertex Office Pod', rating: 5, review: 'The acoustic isolation and air quality are perfect. Best investment I made.' },
  { id: '4', clientName: 'Anita Desai', clientLocation: 'Pune', modelPurchased: 'Zenith Smart Home', rating: 5, review: 'The AI features are mind-blowing. Energy bills dropped 60%. This is the future.' },
];

export const faqs = [
  { id: '1', question: 'What is a modular home?', answer: 'A modular home is built in sections at our factory under controlled conditions, then transported and assembled on your site. This eliminates weather delays, ensures quality, reduces waste by 90%, and cuts delivery time by 60-70%.' },
  { id: '2', question: 'How long does delivery take?', answer: 'Depending on the model, delivery ranges from 4 weeks (office pods) to 18 weeks (large luxury villas). Most standard homes are delivered within 10-14 weeks.' },
  { id: '3', question: 'Are modular homes durable?', answer: 'Absolutely. Our homes use structural steel and cross-laminated timber rated for 50+ years. All come with 15-25 year structural warranty and withstand seismic Zone V conditions.' },
  { id: '4', question: 'Can I customize the design?', answer: 'Yes! Every home can be extensively customized — floor plans, materials, smart features, colors. Use our 3D configurator or work directly with our architects.' },
  { id: '5', question: 'What financing options are available?', answer: 'EMI plans starting from ₹7,100/month, bank loan assistance with partner banks, and flexible payment milestones tied to construction progress.' },
  { id: '6', question: 'Do you handle foundation and site prep?', answer: 'Yes, our turnkey service includes site survey, foundation, utility connections, landscaping, and finishing. You get a completely ready-to-move-in home.' },
];
