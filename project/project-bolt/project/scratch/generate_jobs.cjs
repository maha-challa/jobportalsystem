const fs = require('fs');
const path = require('path');

const CITIES = [
  'Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 'Tirunelveli', 'Erode', 'Vellore',
  'Tiruppur', 'Thanjavur', 'Dindigul', 'Kanchipuram', 'Nagercoil', 'Kumbakonam', 'Hosur',
  'Bengaluru', 'Hyderabad', 'Mumbai', 'Pune', 'Gurugram', 'Noida', 'Delhi', 'Kolkata',
  'Kochi', 'Thiruvananthapuram', 'Remote'
];

const JOB_CATEGORIES = [
  'Information Technology', 'Software Engineering', 'Data Science & Analytics', 'Marketing & Digital',
  'Finance & Accounting', 'Human Resources', 'Sales & Business Development', 'Customer Support',
  'Operations & Logistics', 'Manufacturing', 'Healthcare & Medical', 'Education & Training',
  'Design & Creative', 'Legal & Compliance', 'Civil & Construction', 'Automobile & Engineering',
  'Retail & E-commerce', 'Hospitality & Tourism', 'Media & Journalism', 'Research & Development',
  'Artificial Intelligence & Machine Learning', 'Supply Chain & Procurement', 'Energy & Utilities',
  'Real Estate & Property', 'Beauty & Wellness', 'Sports & Fitness'
];

const companies = [
  'TechCorp', 'DataFlow', 'InnoSoft', 'CloudNine', 'CyberSafe', 'BizStream', 'MarketingPro', 'GlobalLogistics',
  'HealthFirst', 'EduBright', 'DesignHub', 'LegalLink', 'BuildIt', 'AutoDrive', 'ShopEasy', 'StayLux', 'NewsWire',
  'ResearchBase', 'AIMinds', 'SupplyChainX', 'PowerGrid', 'PropGuide', 'BeautyPoint', 'FitLife'
];

const jobTypes = ['full-time', 'part-time', 'remote', 'contract', 'internship'];
const experienceLevels = ['entry', 'mid', 'senior', 'lead', 'executive'];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

let startId = 44;
const jobs = [];

// Ensure each category is covered
JOB_CATEGORIES.forEach((category, index) => {
  const city = CITIES[index % CITIES.length];
  const company = getRandom(companies);
  const type = getRandom(jobTypes);
  const level = getRandom(experienceLevels);
  const salaryMin = 300000 + Math.floor(Math.random() * 500000);
  const salaryMax = salaryMin + 200000 + Math.floor(Math.random() * 500000);

  jobs.push({
    id: (startId++).toString(),
    employer_id: `emp${startId}`,
    company_id: `comp${startId}`,
    title: `${level.charAt(0).toUpperCase() + level.slice(1)} ${category} Specialist`,
    company_name: company,
    description: `Join ${company} as a ${category} Specialist. You will be responsible for driving excellence in ${category.toLowerCase()} initiatives and collaborating with cross-functional teams.`,
    requirements: `Minimum ${Math.floor(salaryMin / 200000)} years of experience in ${category}. Strong proficiency in industry-standard tools and excellent communication skills.`,
    salary_min: salaryMin,
    salary_max: salaryMax,
    salary_currency: 'INR',
    location: city,
    category: category,
    job_type: type,
    experience_level: level,
    experience_years_min: Math.floor(salaryMin / 200000),
    experience_years_max: Math.floor(salaryMax / 200000) + 2,
    skills_required: [category.split(' ')[0], 'Communication', 'Analysis'],
    benefits: ['Health insurance', 'Paid time off', 'Flexible schedule'],
    apply_deadline: null,
    status: 'approved',
    views_count: Math.floor(Math.random() * 100),
    applications_count: Math.floor(Math.random() * 20),
    is_featured: Math.random() > 0.8,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });
});

for (let i = 0; i < 74; i++) {
  const category = getRandom(JOB_CATEGORIES);
  const city = getRandom(CITIES);
  const company = getRandom(companies);
  const type = getRandom(jobTypes);
  const level = getRandom(experienceLevels);
  const salaryMin = 300000 + Math.floor(Math.random() * 1000000);
  const salaryMax = salaryMin + 300000 + Math.floor(Math.random() * 1000000);

  jobs.push({
    id: (startId++).toString(),
    employer_id: `emp${startId}`,
    company_id: `comp${startId}`,
    title: `${level.charAt(0).toUpperCase() + level.slice(1)} ${category} Expert`,
    company_name: company,
    description: `Exciting opportunity at ${company} for an experienced ${category} professional. Lead high-impact projects and contribute to our growing team.`,
    requirements: `Proved track record in ${category}. Expert knowledge of best practices.`,
    salary_min: salaryMin,
    salary_max: salaryMax,
    salary_currency: 'INR',
    location: city,
    category: category,
    job_type: type,
    experience_level: level,
    experience_years_min: Math.floor(salaryMin / 300000),
    experience_years_max: Math.floor(salaryMax / 300000) + 3,
    skills_required: [category.split(' ')[0], 'Strategy', 'Teamwork'],
    benefits: ['Bonus', 'Gym membership', 'Remote options'],
    apply_deadline: null,
    status: 'approved',
    views_count: Math.floor(Math.random() * 200),
    applications_count: Math.floor(Math.random() * 50),
    is_featured: Math.random() > 0.9,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });
}

fs.writeFileSync('scratch/jobs.json', JSON.stringify(jobs, null, 2));
console.log('Jobs generated successfully.');
