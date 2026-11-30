export interface Question {
  prompt: string
  options: string[]
  correct: number
  feedback: string
}

export interface Lesson {
  id: string
  title: string
  intro: string
  sections: [heading: string, explanation: string][]
  practice: Question[]
  source?: [label: string, url: string]
  activity?: 'pricing' | 'responsibility' | 's3' | 'ec2' | 'capacity' | 'availability'
}

function question(prompt: string, options: string[], correct: number, feedback: string): Question {
  return { prompt, options, correct, feedback }
}

export const welcome: Lesson = {
  id: 'welcome', title: 'Welcome to Cloudfield',
  intro: 'Build your cloud skills by tracing how systems work, making small decisions, and explaining the results.',
  sections: [
    ['Your learning path', 'Start with computing basics and the AWS overview. Then connect those ideas to two building blocks: Amazon S3 for objects and Amazon EC2 for virtual servers. The roadmap shows how later modules extend that foundation.'],
    ['A repeatable study routine', 'Read a lesson, try its example, and explain one decision aloud. Use the knowledge check to find what to revisit. Mark the lesson complete when you can explain the idea in your own words.'],
    ['Save your place', 'Cloudfield saves completions and the last opened lesson in this browser. You can reopen a completed lesson whenever you want to review it.']
  ],
  practice: [question('What is a good way to check that you understand a lesson?', ['Repeat the title', 'Explain a decision from the example in your own words'], 1, 'Explaining the decision shows whether you can apply the concept.')]
}

export const sandbox: Lesson = {
  id: 'sandbox', title: 'Sandbox Environment',
  intro: 'Plan an AWS experiment and practice the checks you would make in an authorized training account.',
  sections: [
    ['Before the session', 'Use the training environment assigned by your provider. Confirm you are in the intended account and Region, know when your session expires, and know which services and actions the environment permits.'],
    ['Make one observation', 'Pick a small goal: locate the EC2 Instances view and identify the Region and instance-state column. Write down what you expect to see, then compare it with the console. This observation requires no resource creation.'],
    ['Close the loop', 'If an authorized exercise creates resources, record their names and Regions. Remove them as the exercise directs and verify their final state. A stopped EC2 instance can still have billable attached storage.']
  ],
  practice: [
    question('What should you verify before changing a training resource?', ['Account, Region, and permitted actions', 'Only the browser theme'], 0, 'Those checks prevent changes in the wrong environment and help you stay within the exercise.'),
    question('You stopped a demo instance. What could still incur charges?', ['Nothing associated with the instance', 'An attached EBS volume'], 1, 'EBS storage can still be billed independently of instance compute.')
  ],
  source: ['Amazon EC2 instance lifecycle', 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html']
}

export const foundations: Lesson[] = [
  {
    id: 'introduction-to-computing', title: 'Introduction to Computing',
    intro: 'Follow a familiar action through a computer, from the moment you give it input to the moment you see a result.',
    sections: [
      ['Input, processing, and output', 'When you search a photo library, your query is input. The app searches its index and ranks matching files during processing. The results list is output. Saving your search adds a storage step.'],
      ['Hardware and software', 'Hardware is the physical equipment, including the processor and storage device. Software includes the operating system and applications. The operating system manages access to shared resources so several programs can run on one device.'],
      ['Trace a download', 'Your browser sends a request across a network. A server finds the requested file and sends bytes back. Your browser may display those bytes directly or ask the operating system to save them.']
    ],
    practice: [
      question('Which action is processing in a bus timetable app?', ['Entering a stop name', 'Finding departures for that stop', 'Displaying the departure list'], 1, 'Processing transforms the stop name into a list of matching departures.'),
      question('Which example is hardware?', ['A solid-state drive', 'A text editor', 'A file sharing protocol'], 0, 'The drive is physical equipment. A text editor is software and a protocol defines communication rules.')
    ]
  },
  {
    id: 'basic-computing-concepts', title: 'Basic Computing Concepts',
    intro: 'See how servers, data centers, and virtualization let many workloads share physical infrastructure.',
    sections: [
      ['Clients and servers', 'A client asks for something over a network. A server receives the request and responds. One machine can play both roles: a web server may itself act as a client when it asks a database for records.'],
      ['Inside a data center', 'Servers need power, cooling, storage, and network connections. A data center provides these at scale. Backup power and redundant network paths reduce the effect of some equipment failures.'],
      ['Virtualization', 'A hypervisor allocates physical resources to virtual machines. Each VM can run a guest operating system with its own view of CPU, memory, and storage. This lets several operating systems share a host while maintaining boundaries between their workloads.']
    ],
    practice: [
      question('A web app asks a database for a record. What role does the app play in that exchange?', ['Client', 'Hypervisor', 'Physical host'], 0, 'In this exchange, the app sends a request to the database server.'),
      question('What lets several guest operating systems run on one host?', ['A load balancer', 'A hypervisor'], 1, 'The hypervisor presents virtual hardware and manages how guest systems use the physical host.')
    ],
    source: ['AWS guide to virtualization', 'https://aws.amazon.com/what-is/virtualization/']
  },
  {
    id: 'development-team-roles', title: 'Development Team Roles',
    intro: 'Follow a change from the first user need through release and operation.',
    sections: [
      ['Discover the problem', 'A product owner or product manager helps prioritize outcomes. Designers investigate user needs and prototype how a change might work. A project manager coordinates milestones, dependencies, and risks.'],
      ['Build and verify', 'Engineers implement the change and review one another’s code. Testers and developers check behavior together. A useful acceptance criterion identifies the starting condition, the action, and the result someone can observe.'],
      ['Operate and improve', 'Operations and platform engineers help teams ship, observe, and recover services. On a small team, people often share several roles. For a failed release, make ownership explicit: who leads recovery, who investigates, and who updates affected users?']
    ],
    practice: [
      question('Two teams need the same engineer next week. Who typically coordinates the schedule and dependencies?', ['The project manager', 'The end user', 'The build server'], 0, 'Schedule dependencies are a project coordination responsibility.'),
      question('Which is a testable acceptance criterion?', ['Make uploads nicer', 'Use the latest tools', 'An oversized file shows an error and stays out of the upload queue'], 2, 'The criterion names an input and the observable result.')
    ]
  },
  {
    id: 'what-is-cloud-computing', title: 'What Is Cloud Computing?',
    intro: 'Compare renting computing capabilities on demand with buying and operating equipment yourself.',
    sections: [
      ['On-demand resources', 'Cloud computing gives customers access to computing resources over a network. Teams can request resources when needed and pay according to the provider’s pricing model. Removing resources when work ends can avoid ongoing usage charges.'],
      ['Choose how much to manage', 'Infrastructure as a service gives you building blocks such as virtual machines. Platform as a service manages more of the environment so you can focus on the application. Software as a service delivers an application ready for users to configure and use.'],
      ['Choose where it runs', 'Public clouds serve different customers on shared provider infrastructure. Private clouds serve one organization. Hybrid designs connect distinct environments so workloads or data can move between them under defined controls.']
    ],
    practice: [
      question('You rent a VM and patch its operating system yourself. Which model best describes that?', ['SaaS', 'IaaS', 'PaaS'], 1, 'The provider supplies infrastructure and you manage the guest operating system and application.'),
      question('A company links a private cloud to a public cloud to support a workload. What is this design called?', ['Hybrid cloud', 'Software as a service'], 0, 'A hybrid design connects separate environments.')
    ],
    source: ['AWS overview of cloud computing', 'https://aws.amazon.com/what-is-cloud-computing/']
  },
  {
    id: 'advantages-of-cloud-computing', title: 'Advantages of Cloud Computing',
    intro: 'Consider how cloud services change the way a small team handles uncertain demand.',
    sections: [
      ['Match capacity to demand', 'A ticketing site might need much more capacity on launch day than on an ordinary morning. Elasticity lets it add capacity for the peak and remove some later. Scaling still needs rules, quotas, testing, and time for extra resources to become ready.'],
      ['Experiment with less setup', 'An analyst can request a test environment, run a trial, and remove it when finished. That shortens the time between a hypothesis and an observation. Usage charges depend on the resources that remain and how they are billed.'],
      ['Deploy near your users', 'A provider’s geographic footprint makes it possible to choose locations closer to users. Consider latency alongside data residency, service availability, and the overhead of operating in multiple locations.']
    ],
    practice: [
      question('What is an example of elasticity?', ['Buying hardware for the largest conceivable peak', 'Adding capacity during a rush and removing it afterward'], 1, 'Elasticity is the ability to expand and contract capacity as demand changes.'),
      question('Which action helps realize the cost benefit of a short-lived experiment?', ['Delete resources that the experiment no longer needs', 'Leave resources running with a memorable name'], 0, 'Resource cleanup helps stop avoidable usage and storage costs.')
    ],
    activity: 'capacity',
    source: ['AWS cloud computing benefits', 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html']
  },
  {
    id: 'what-is-aws', title: 'What Is AWS?',
    intro: 'Learn how AWS services expose cloud capabilities and how people and programs access them.',
    sections: [
      ['A platform of services', 'AWS offers services for running applications, storing data, delivering traffic, and other tasks. An event photo site could run a processing program on EC2 and keep original images in S3. IAM controls which identities can perform actions.'],
      ['Three entry points', 'The AWS Management Console helps people explore through a browser. The AWS CLI issues commands from a terminal. SDKs let applications call service APIs through language-specific libraries. Each entry point acts with the permissions of an identity.'],
      ['Know the scope', 'Many resources are regional. Confirm the selected Region before assuming a resource is missing. Some services have a global scope or use global endpoints, so check the documentation for the service you use.']
    ],
    practice: [
      question('A Python app needs to call S3 programmatically. Which interface is the natural fit?', ['A slide deck', 'An AWS SDK', 'A browser bookmark'], 1, 'The SDK provides language-specific methods for calling AWS APIs.'),
      question('A teammate sees an instance you cannot find. What should you compare first?', ['Account and Region', 'Monitor size'], 0, 'Resources appear within their account and regional scope, subject to your permissions.')
    ],
    source: ['AWS overview', 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html']
  },
  {
    id: 'aws-pricing', title: 'AWS Pricing',
    intro: 'Estimate an AWS workload by identifying what is measured and pricing each quantity.',
    sections: [
      ['Identify usage dimensions', 'A workload can generate charges for compute duration, data stored, requests, and data transfer. The exact dimensions and rates depend on the service, Region, configuration, and pricing arrangement.'],
      ['Separate runtime and retained resources', 'Stopping an instance may stop its compute charge while leaving charges for attached storage. A cost estimate should count resources that survive the end of a task and any transfer charges that apply.'],
      ['Model before deployment', 'Record expected hours, volume, and traffic before using AWS Pricing Calculator. Revisit the estimate after deployment with measured usage. Commitments can change effective rates and are most appropriate when usage is predictable.']
    ],
    activity: 'pricing',
    practice: [
      question('Which items might all appear in the same workload estimate?', ['Compute, retained storage, and transfer', 'Only logins to the console'], 0, 'Services can meter separate dimensions at the same time.'),
      question('What inputs are needed in addition to the service name?', ['The project logo', 'Region, configuration, and expected usage'], 1, 'Rates and billing dimensions can vary with each of these inputs.')
    ],
    source: ['AWS pricing', 'https://aws.amazon.com/pricing/']
  },
  {
    id: 'aws-infrastructure', title: 'AWS Infrastructure Overview',
    intro: 'Understand how geographical and physical boundaries influence where you deploy an application.',
    sections: [
      ['Regions', 'A Region is a geographic area containing multiple Availability Zones. Choose a Region by considering latency, data residency, services offered, and pricing. Many resources need explicit replication to exist in a second Region.'],
      ['Availability Zones', 'An Availability Zone includes one or more data centers. Zones in the same Region are designed to provide separate failure domains with low-latency connectivity between them. Deploy across zones to reduce dependence on a single zone.'],
      ['Edge locations', 'A content delivery network such as CloudFront can serve cached material from points near viewers. This can reduce the time required to deliver content and reduce requests to the origin.']
    ],
    practice: [
      question('Which layout reduces dependency on a single Availability Zone?', ['Two servers in the same AZ', 'A server in each of two AZs'], 1, 'Workloads in separate zones can keep serving if one zone becomes unavailable, assuming traffic and data are configured accordingly.'),
      question('What should you consider when choosing a Region?', ['Latency, residency obligations, and service availability', 'Only the Region name'], 0, 'Regional choice affects how the workload operates and meets its requirements.')
    ],
    activity: 'availability',
    source: ['AWS global infrastructure', 'https://aws.amazon.com/about-aws/global-infrastructure/']
  },
  {
    id: 'aws-services', title: 'AWS Services and Categories',
    intro: 'Identify what a workload needs and match each requirement to a service category.',
    sections: [
      ['Compute and storage', 'Compute runs instructions. Choose a compute service for an application or a background job. Storage holds data, and the best type depends on what the workload expects: objects, blocks, or a shared file system.'],
      ['Networking and databases', 'Networking connects components and controls how traffic reaches them. Databases make records available for reads and updates with the capabilities of their data model. Choose based on the access patterns and the consistency the application needs.'],
      ['Identity and observability', 'Identity services govern who can perform actions. Observability tools collect signals that help operators diagnose issues. A photo app might combine EC2, S3, a VPC, IAM, and CloudWatch because each answers a different requirement.']
    ],
    practice: [
      question('Where would you store uploaded image files as objects?', ['Amazon EC2', 'Amazon S3', 'Amazon VPC'], 1, 'Amazon S3 stores data as objects inside buckets.'),
      question('Which service is meant for collecting metrics and setting alarms?', ['Amazon CloudWatch', 'Amazon S3'], 0, 'CloudWatch gathers observability data and supports alarms on metrics.')
    ],
    source: ['AWS cloud products', 'https://aws.amazon.com/products/']
  },
  {
    id: 'shared-responsibility', title: 'AWS Shared Responsibility Model',
    intro: 'Decide who secures each layer of a workload and see how the answer changes across services.',
    sections: [
      ['Infrastructure and configuration', 'AWS secures the infrastructure that runs its services, including physical facilities and underlying hosts. Customers secure their use of the service: identities, data, and the settings and software they control.'],
      ['Compare EC2 and S3', 'With EC2, you manage the guest operating system and the applications you install. S3 provides a managed storage service, with AWS operating its underlying systems. You still decide which identities can access your objects and how the data is used.'],
      ['Apply it to a workload', 'Imagine a team running an image uploader on EC2 and storing photos in S3. Give guest OS updates to the team responsible for the instance. Give bucket permissions to the data or platform owner. AWS maintains the physical infrastructure behind both services.']
    ],
    activity: 'responsibility',
    practice: [
      question('Who patches the guest operating system on an ordinary EC2 instance?', ['AWS', 'The customer'], 1, 'The customer controls and maintains the guest operating system.'),
      question('Who configures which users have access to an S3 bucket?', ['The customer', 'AWS data center staff'], 0, 'AWS provides access controls. Customers decide and configure who can access their bucket.')
    ],
    source: ['AWS Shared Responsibility Model', 'https://aws.amazon.com/compliance/shared-responsibility-model/']
  },
  {
    id: 'amazon-s3', title: 'Amazon S3',
    intro: 'Explore how object storage holds files and how you can manage their access and lifecycle.',
    sections: [
      ['Buckets, keys, and objects', 'A bucket groups objects. Each object has data, metadata, and a key that identifies it within the bucket. A key such as photos/spring.jpg can look like a file path. In a general purpose bucket, the prefix is part of the key.'],
      ['Access and recovery', 'Grant permissions to the identities that need them and keep public access blocked unless you have an intentional public use case. With versioning enabled, a new upload to the same key can preserve the older version. Versioned objects still require a lifecycle and retention plan.'],
      ['Demonstration', 'In the simulation, upload a private report, replace it, and inspect its versions. The exercise models a single bucket with versioning enabled. In a real authorized sandbox, use a small test file, verify access and cleanup, and remove retained versions if your exercise requires deleting the bucket.']
    ],
    activity: 's3',
    practice: [
      question('What does photos/spring.jpg represent in a general purpose S3 bucket?', ['An object key', 'An Availability Zone', 'An IAM role'], 0, 'The full string identifies the object. Prefixes can help group keys for browsing and policies.'),
      question('Which feature can help recover the previous contents of an overwritten object?', ['S3 Versioning', 'Changing the bucket name'], 0, 'With versioning enabled before the overwrite, the previous version can be retrieved.')
    ],
    source: ['Amazon S3 User Guide', 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html']
  },
  {
    id: 'amazon-ec2', title: 'Amazon EC2',
    intro: 'Choose the building blocks for an EC2 instance and practice its lifecycle without using an AWS account.',
    sections: [
      ['Select an image and size', 'An Amazon Machine Image supplies the software and configuration used to start a new instance. An instance type sets the available CPU, memory, and other characteristics. Choose the size based on measured needs.'],
      ['Connect and monitor', 'The instance resides in a subnet. A security group controls permitted network traffic. Use a connection method approved for the environment and avoid broad inbound rules. CloudWatch can show EC2 metrics such as CPU utilization.'],
      ['Lab: manage a test instance', 'Launch the simulated instance and observe its running state. Stop it, switch to a larger instance type, and start again. Verify the new type and then terminate it. The model represents an EBS-backed instance with its root volume configured to delete on termination.']
    ],
    activity: 'ec2',
    practice: [
      question('What does the instance type primarily determine?', ['CPU, memory, and related capacity', 'The organization’s AWS billing address'], 0, 'The type describes the capacity profile. The image provides the starting software.'),
      question('In this EBS-backed exercise, what should you do before changing the instance type?', ['Stop the instance', 'Terminate the instance'], 0, 'Changing to a compatible type generally requires stopping the EBS-backed instance first.')
    ],
    source: ['Amazon EC2 User Guide', 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html']
  }
]

export const recap: Lesson = {
  id: 'foundations-review', title: 'Cloud Foundations Review',
  intro: 'Bring the module together by making storage, compute, access, and cost decisions for a small workload.',
  sections: [
    ['Design a file processor', 'An app processes documents submitted during business hours. Store input and output as objects in S3. Run the processor on EC2 if you need control over its operating environment. Use an IAM role to limit access to the required objects.'],
    ['Plan for demand and cleanup', 'Track when jobs arrive and how long they take. Estimate usage before choosing a capacity profile. During cleanup, check for persistent objects, volumes, and versions as well as running instances.']
  ],
  practice: [
    question('Where should you place the documents for object-based retrieval?', ['Amazon S3', 'Amazon VPC'], 0, 'S3 provides object storage accessible through service APIs.'),
    question('Who is responsible for updating the application running on the instance?', ['The customer', 'The AWS physical facility operator'], 0, 'The application is under customer control.'),
    question('What improves availability within a Region?', ['Two instances placed in the same AZ', 'Deployment across separate AZs with appropriate traffic routing and data access'], 1, 'Separate zones reduce reliance on one failure domain.'),
    question('Which item should be checked after stopping an instance?', ['Remaining storage', 'The laptop battery'], 0, 'Persistent storage can still generate charges after compute stops.')
  ]
}
