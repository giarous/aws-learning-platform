import type { Question } from './lessons.ts'

export const extensionQuestions: Partial<Record<string, Question>> = {
  'introduction-to-computing': {
    prompt: 'Which component keeps a saved photo after power is removed?',
    options: ['RAM', 'The SSD holding the file', 'The CPU register'], correct: 1,
    feedback: 'Persistent storage retains files after shutdown. RAM and registers hold temporary working state.'
  },
  'basic-computing-concepts': {
    prompt: 'At which lifecycle stage would the team compare actual error rates after a feature launches?',
    options: ['Analyze', 'Design', 'Maintain'], correct: 2,
    feedback: 'Maintenance uses real operating signals to improve and repair the deployed feature.'
  },
  'development-team-roles': {
    prompt: 'Who would typically validate that the team can restore the production database?',
    options: ['A database administrator', 'A graphic designer', 'The application user'], correct: 0,
    feedback: 'Database administration includes backup, recovery, and performance work. Other teams can participate in the recovery test.'
  },
  'what-is-cloud-computing': {
    prompt: 'Which operating task usually shifts to the provider when a team moves from IaaS to a managed application platform?',
    options: ['Design the app’s user interface', 'Maintain the supported operating system and runtime', 'Choose who can read customer records'], correct: 1,
    feedback: 'A managed app platform typically operates more of the environment. The team still owns the code and data access choices.'
  },
  'advantages-of-cloud-computing': {
    prompt: 'The site adds servers quickly, but each server takes five minutes to initialize. What should the team measure before a release?',
    options: ['Only peak traffic', 'How far ahead it must add capacity to handle bursts', 'The account name'], correct: 1,
    feedback: 'Elasticity helps only when new capacity is ready in time. Startup latency informs scaling rules and planning.'
  },
  'what-is-aws': {
    prompt: 'Where should you look for the input parameters and error responses of an AWS operation?',
    options: ['The service API reference', 'A customer case study', 'The billing dashboard'], correct: 0,
    feedback: 'The API reference defines operation inputs, outputs, and errors.'
  },
  'aws-pricing': {
    prompt: 'A calculator gives monthly service charges. What would you add to compare total ownership costs?',
    options: ['Only the number of named services', 'The old system’s costs only', 'Migration, staff time, and other costs outside the estimate'], correct: 2,
    feedback: 'Total cost of ownership includes direct and indirect costs over a comparable period.'
  },
  'aws-infrastructure': {
    prompt: 'A nearby CloudFront location has the object cached. Where can the response come from?',
    options: ['The viewer’s closest available cache serving that request', 'All Availability Zones simultaneously', 'Only the database'], correct: 0,
    feedback: 'A cache hit can serve content at the edge without forwarding that request to the origin.'
  },
  'aws-services': {
    prompt: 'You need to know which identity called an API that changed an AWS resource. Where do you start?',
    options: ['AWS CloudTrail', 'Amazon ECR', 'AWS Direct Connect'], correct: 0,
    feedback: 'CloudTrail records AWS API activity. Config helps investigate recorded configurations.'
  },
  'shared-responsibility': {
    prompt: 'After moving a database from EC2 to a standard RDS service, which responsibility stays with the customer?',
    options: ['Physical host maintenance', 'Manage application database users and data access', 'Replace failed racks'], correct: 1,
    feedback: 'The customer controls identities and data access even when AWS manages underlying database infrastructure.'
  },
  'amazon-s3': {
    prompt: 'Which class is designed for long-lived archives when extended retrieval time is acceptable?',
    options: ['S3 Glacier Deep Archive', 'S3 Standard for daily reads', 'S3 One Zone-IA for recreatable working data'], correct: 0,
    feedback: 'Deep Archive prioritizes low storage cost and trades that for slower restores and minimum duration considerations.'
  },
  'amazon-ec2': {
    prompt: 'Your web worker needs to put objects into one S3 prefix. How should it obtain authorization?',
    options: ['Store a permanent access key in the AMI', 'Attach a least-privilege IAM role to the instance', 'Open port 443 to everyone'], correct: 1,
    feedback: 'An attached instance role provides temporary credentials scoped to the required operation. Network access alone does not grant S3 permissions.'
  }
}
