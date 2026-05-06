const fs = require('fs');
const path = require('path');

const sampleJobsPath = path.join(__dirname, '../src/data/sampleJobs.ts');
const generatedJobsPath = path.join(__dirname, 'generate_jobs.js');

// This is a bit tricky because generated_jobs.js is a script, not JSON.
// But we can just run it or read its output.
// Actually, I'll just write the generated jobs to a JSON file first.
