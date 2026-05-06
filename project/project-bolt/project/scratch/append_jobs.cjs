const fs = require('fs');
const path = require('path');

const sampleJobsPath = 'src/data/sampleJobs.ts';
const jobsJsonPath = 'scratch/jobs.json';

const generatedJobs = JSON.parse(fs.readFileSync(jobsJsonPath, 'utf8'));

let content = fs.readFileSync(sampleJobsPath, 'utf8');
const lastBracketIndex = content.lastIndexOf('];');

if (lastBracketIndex === -1) {
  console.error('Could not find end of array');
  process.exit(1);
}

const formattedJobs = generatedJobs.map(job => `  ${JSON.stringify(job, null, 2).replace(/\n/g, '\n  ')}`).join(',\n');

const newContent = content.slice(0, lastBracketIndex).trimEnd();
const finalContent = newContent.endsWith(',') ? newContent : newContent + ',';

const output = finalContent + '\n' + formattedJobs + '\n];\n';

fs.writeFileSync(sampleJobsPath, output);
console.log('Successfully added ' + generatedJobs.length + ' jobs.');
