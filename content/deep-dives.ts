type Section = [title: string, explanation: string]
type Example = [label: string, explanation: string]
type Reference = [label: string, url: string]

interface DeepDive {
  objectives: string[]
  sections: Section[]
  explorer: { title: string; instruction: string; choices: Example[] }
  references?: Reference[]
}

export const deepDives: Partial<Record<string, DeepDive>> = {
  welcome: {
    objectives: ['Set a practical goal for cloud study', 'Plan time for discussion, practice, and reflection'],
    sections: [
      ['What the program prepares you for', 'AWS re/Start is designed to build practical skills for entry-level IT and cloud roles. The supplied 12-week agenda blends computing, Linux, networking, security, Python, databases, AWS operations, AI, certification review, and professional skills. Check the course roadmap to see the module order.'],
      ['How to participate', 'Plan regular time at a computer. Use your cohort’s student guides and activity templates alongside instruction where available. Alternate reading with hands-on exercises, knowledge checks, discussion, and professional practice. Ask a peer to explain a result and compare it with your own reasoning.'],
      ['Introduce yourself', 'Prepare a short cohort introduction. Share your name, where you are from, one detail you are comfortable sharing, and something you want to be able to do by the end. Use that last point to set a measurable learning goal.']
    ],
    explorer: { title: 'Build your study routine', instruction: 'Choose a part of the learning routine to plan your next session.', choices: [
      ['Discuss', 'Explain a service choice to a peer and ask them to name a tradeoff.'],
      ['Practice', 'Predict the result of a small scenario, try it in the simulator, and record what surprised you.'],
      ['Reflect', 'Use a quiz result to choose one concept to revisit. Write a one-sentence explanation from memory.']
    ] }
  },
  sandbox: {
    objectives: ['Identify the boundaries of a managed lab', 'Choose a connection method and verify cleanup'],
    sections: [
      ['Work within the session', 'In a provider-managed lab, start the assigned session, wait for the account indicator to show readiness, then open the lab console. Keep the instructions and console visible side by side. If the console does not open, check whether your browser blocked the new tab.'],
      ['Read the current restrictions', 'The supplied guide lists restrictions for EC2, EBS, networking, databases, S3, and other services. Treat these as examples of controls enforced by the lab provider. Available Regions, instance sizes, quotas, actions, and connection methods can vary. Check the current lab settings before choosing resources.'],
      ['Examples of sandbox limits', 'The supplied cohort handout limited EC2 to selected Linux and Windows images, small burstable types, selected EBS classes, and On-Demand purchasing. It also constrained EC2 Auto Scaling and container clusters. For databases, it listed selected RDS engines, small instances, capped general-purpose storage, and no standby. IAM and KMS access were largely read-only, with pre-provisioned roles where supported. Domain registration, S3 Object Lock, and selected reserved or recovery features were disabled. This is a historical example of lab policy. The session’s current instructions govern actual limits.'],
      ['Connect only when authorized', 'An approved Linux connection may use the browser, Session Manager, or SSH depending on the lab. OpenSSH and PuTTY use different private-key formats in some environments. Keep lab keys private and confirm the expected host and username. For an authorized Windows exercise, follow the provider’s Remote Desktop workflow.'],
      ['Linux login walkthrough', 'Start with the instance’s approved address or connection endpoint and the login name specified by its image. For OpenSSH, restrict the private key to your own account, then pass the key path, username, and host to the client. A PuTTY workflow may need a PPK key and the expected host set in the saved session. Verify the host fingerprint through your provider before trusting it. A timeout may point to routing or firewall rules. A credential error may indicate the wrong login name or key.'],
      ['Review and end the session', 'Record the result, stop or remove the resources assigned by the exercise, check for remaining volumes or objects, sign out, and end the lab through its control panel. Temporary access can expire even if a browser tab remains open.']
    ],
    explorer: { title: 'Sandbox readiness check', instruction: 'Inspect the account, connection, and cleanup checkpoints.', choices: [
      ['Account', 'Confirm the account, Region, time remaining, and actions allowed. A resource absent from one Region may exist in another.'],
      ['Connection', 'Use the approved client and credentials for the selected OS. Verify the destination before trusting a host or entering credentials.'],
      ['Cleanup', 'Verify the resource inventory, then end the session using the provider control panel.']
    ] }
  },
  'introduction-to-computing': {
    objectives: ['Trace a digital action across an application, a computer, and a network', 'Explain the job of each major hardware component and the operating system'],
    sections: [
      ['From everyday tasks to applications', 'A video call, online purchase, or school assignment starts with an application. An application is software written to perform tasks. A web app combines code in a browser with server-side capabilities. A mobile or desktop app runs on the device and may call remote services. Games can run on consoles, computers, or phones and can operate offline or over a network.'],
      ['Inside the computer', 'The motherboard is a circuit board that connects components and ports. The CPU executes arithmetic, logic, and input/output instructions. Multiple cores can run several streams of work at once, though speed also depends on the software. RAM holds the data and instructions in use and generally loses them when power is removed.'],
      ['Persistent storage', 'A drive keeps files and programs after shutdown. An HDD reads magnetic platters, while an SSD uses flash memory. Compare capacity, throughput, and latency when choosing a drive. A large drive can hold more files without necessarily loading them faster.'],
      ['Networks and operating systems', 'A network connects devices so they can exchange data and share resources. Ethernet uses a cable and Wi-Fi uses radio. The network interface connects the device to that link and has a rated speed. The OS coordinates hardware access, files, applications, and networking, and typically supplies a command-line or graphical interface.']
    ],
    explorer: { title: 'Follow a photo upload', instruction: 'Select a component to see its role in the upload.', choices: [
      ['Storage', 'The photo’s bytes live on persistent storage before upload. If the computer restarts, the saved original remains.'],
      ['CPU and RAM', 'The CPU executes the editor’s instructions. RAM holds the open photo and intermediate data while the app processes it.'],
      ['Network interface', 'The interface sends the request over the local link so the upload can reach a remote service.'],
      ['Operating system', 'The OS coordinates the app’s access to the file, CPU time, memory, and network interface.']
    ] }
  },
  'basic-computing-concepts': {
    objectives: ['Distinguish servers, data centers, and virtual machines', 'Follow a software change through its lifecycle'],
    sections: [
      ['Who runs a data center?', 'A company can operate its own facility, rent space and power in a colocation site, or buy computing services from a provider. Ownership affects who maintains racks, networking, physical access, and facilities. Work still needs fault planning regardless of location.'],
      ['Why teams use VMs', 'VMs let teams isolate workloads and use physical capacity efficiently. Images make deployments repeatable. Teams can provision and replace VMs quickly and select sizes for their workloads. Isolation and resource limits still need verification.'],
      ['Plan, analyze, and design', 'Suppose a library wants a live availability indicator. First identify the outcome and constraints. Analyze what readers need and what catalog data already exists. Then design the API, interface, data model, and failure behavior before deciding what to build.'],
      ['Develop, test, deploy, and maintain', 'Build the change in small increments and verify requirements with test cases. Deploy with a rollback plan. Observe errors and latency, fix defects, and improve the feature after launch. The lifecycle can repeat in short cycles instead of proceeding as a single pass.']
    ],
    explorer: { title: 'Ship a library feature', instruction: 'Explore what the team produces at each lifecycle stage.', choices: [
      ['Plan', 'Define the problem and set a measurable goal, such as a reduction in desk inquiries.'],
      ['Analyze', 'Interview readers and learn how frequently availability data changes.'],
      ['Design', 'Decide how the API signals availability when the catalog is delayed.'],
      ['Develop', 'Implement the API and UI with changes small enough to review.'],
      ['Test', 'Check available, unavailable, delayed, and error responses.'],
      ['Deploy', 'Release to a small audience and confirm the error rate before widening access.'],
      ['Maintain', 'Tune alert thresholds and prioritize defects using observed usage.']
    ] }
  },
  'development-team-roles': {
    objectives: ['Explain the responsibilities of the core development roles', 'Coordinate handoffs using observable outcomes'],
    sections: [
      ['Analysts and project managers', 'A business or systems analyst translates stakeholder needs and constraints into requirements and process models. A project manager coordinates scope, schedules, risks, and dependencies and communicates changes to stakeholders.'],
      ['Developers, quality assurance, and database administrators', 'Developers design, implement, review, and debug software. Quality assurance helps identify risk, design checks, reproduce problems, and assess readiness. A database administrator protects data availability and integrity through access controls, backups, recovery tests, and performance work.'],
      ['Effective collaboration', 'Agree on what done means, name owners for decisions, and share evidence early. A bug report should describe expected and observed behavior, its environment, and reproduction steps. During a release, someone owns rollback and someone communicates status.']
    ],
    explorer: { title: 'Route a release issue', instruction: 'Choose an issue to see who should lead the first response.', choices: [
      ['Requirement unclear', 'An analyst clarifies the workflow with users and makes the expected behavior testable.'],
      ['Deadline slips', 'The project manager rechecks dependencies and agrees scope or timing changes with stakeholders.'],
      ['Regression found', 'Quality assurance records the failing path. A developer isolates and fixes the defect.'],
      ['Restore needed', 'The database administrator validates backups and coordinates the restore with developers and operations.']
    ] }
  },
  'what-is-cloud-computing': {
    objectives: ['Compare on-premises and cloud capacity decisions', 'Explain service models and deployment models using examples'],
    sections: [
      ['Capacity as a decision', 'Owning a data center involves procurement, installation, power, space, and staffing before the first workload can run. Cloud infrastructure changes procurement into an API or console operation and can change fixed capacity into measured usage. Customers still plan reliability, testing, quotas, and security.'],
      ['Map responsibilities by layer', 'In IaaS the provider manages the physical facility and virtualization while the customer manages the guest OS, app, and data. A managed application platform can also handle the OS and runtime. In SaaS the provider runs the application, while customers still manage such things as user access and data handling. Exact boundaries are service-specific.'],
      ['Deploy the right workload in the right place', 'A cloud-only deployment places its workloads in cloud services. A private or on-premises approach gives the organization dedicated infrastructure and direct control. A hybrid design keeps selected components in each and needs reliable connectivity and clear data boundaries. Typical cloud workloads include collaboration, backup, web apps, data analysis, and development environments.']
    ],
    explorer: { title: 'Choose a service model', instruction: 'Select a team goal to compare how much that team operates.', choices: [
      ['Control the OS', 'IaaS supports a custom guest OS and gives the team patching and configuration ownership.'],
      ['Deploy application code', 'A managed platform offers a supported runtime and leaves application changes with the team.'],
      ['Use a finished application', 'SaaS provides an application. The team configures accounts, data access, and settings.']
    ] }
  },
  'advantages-of-cloud-computing': {
    objectives: ['Connect the six cloud advantages to operational decisions', 'Describe when cloud benefits depend on workload design'],
    sections: [
      ['Fixed and variable expense', 'Buying equipment requires an upfront commitment and can leave idle capacity. Usage-based services turn part of that into a variable bill. Provider economies of scale can reduce unit costs, but compare rates and usage for your own workload.'],
      ['Less guessing, faster experiments', 'Elastic capacity reduces the need to buy for a guessed peak. Plan resource limits and test scale-out delays. Fast provisioning shortens the time to test ideas, and managed services provide capabilities such as analytics without building every supporting system.'],
      ['Shift facility work and expand geographically', 'Providers handle facility power, cooling, hardware installation, and physical maintenance. Teams can direct their time to their application. Regional availability can shorten international rollout, but a second Region adds decisions about data replication, governance, and failover.'],
      ['Research real outcomes', 'Pick a public AWS customer case study. Identify the old constraint, the deployment change, and the reported outcome. Separate a measured result from a stated benefit and ask how you would verify the outcome independently.']
    ],
    references: [['AWS customer stories', 'https://aws.amazon.com/solutions/case-studies/']],
    explorer: { title: 'What changes during a ticket sale?', instruction: 'Compare capacity choices before, during, and after demand spikes.', choices: [
      ['Quiet day', 'Run the capacity needed for normal traffic. Measure utilization and identify a trustworthy scaling signal.'],
      ['Sale opens', 'Add capacity as traffic increases. Check startup time and make sure downstream services can keep up.'],
      ['Sale ends', 'Reduce capacity as demand falls and check that unused resources do not continue to accumulate costs.']
    ] }
  },
  'what-is-aws': {
    objectives: ['Trace a web service API request', 'Choose the right AWS interface and documentation', 'Identify the AWS CAF perspectives'],
    sections: [
      ['Web services and APIs', 'A web service exposes capabilities over a network. An API defines the operations, inputs, and responses a client can use. JSON and XML encode structured messages. Examples include an inventory API that returns stock levels and a storage API that retrieves an object.'],
      ['From a server room to AWS', 'A local router and firewall have cloud equivalents in VPC routing, security groups, and network ACLs. An EC2 instance supplies virtual compute, and an AMI carries a repeatable starting configuration. ELB distributes eligible traffic. Attach EBS for block storage, use S3 for objects, and choose a database such as DynamoDB for application records when its access model fits.'],
      ['AWS Cloud Adoption Framework', 'AWS CAF looks at adoption through six perspectives. Business defines value and outcomes. People covers skills and organizational change. Governance manages investment and risk. Platform designs and builds cloud capabilities. Security protects workloads and data. Operations makes services reliable to run.'],
      ['Find the right documentation', 'A user guide helps you perform a task. An API reference lists operations and errors. The CLI command reference documents flags and output. Developer guides and tutorials help you build complete examples, while whitepapers explain architectural tradeoffs. Check the date and Region for current features and consult the Lambda runtime table for supported language versions.']
    ],
    references: [
      ['AWS Cloud Adoption Framework', 'https://aws.amazon.com/cloud-adoption-framework/'],
      ['AWS Documentation', 'https://docs.aws.amazon.com/'],
      ['AWS CloudShell guide', 'https://docs.aws.amazon.com/cloudshell/latest/userguide/welcome.html'],
      ['Lambda runtimes', 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html']
    ],
    explorer: { title: 'Documentation scavenger hunt', instruction: 'Predict where you would look, then reveal a route.', choices: [
      ['Find an EC2 API operation', 'Open the EC2 API Reference for request parameters, responses, and errors. Use the EC2 User Guide for workflow context.'],
      ['Create an S3 bucket', 'Use the S3 User Guide and locate the section on creating buckets. Check bucket type and Region.'],
      ['Find a browser terminal', 'Look up AWS CloudShell. It provides a browser-based shell with console credentials in supported environments.'],
      ['Check a Lambda runtime', 'Use the Lambda Developer Guide runtime table to find supported versions and lifecycle dates.'],
      ['Find a serverless tutorial', 'Look in the Lambda Developer Guide for a tutorial that connects a function to another service, such as API Gateway. Identify each service’s responsibility.']
    ] }
  },
  'aws-pricing': {
    objectives: ['Compare usage, volume, commitment, and custom pricing', 'Estimate direct and indirect costs with the same scope on both sides'],
    sections: [
      ['On-demand, commitment, and volume', 'On-Demand pricing is useful when usage is uncertain. Reserved Instance terms may offer All Upfront, Partial Upfront, or No Upfront payment depending on the offering. Savings Plans apply a usage commitment to eligible compute. Some services have volume tiers, while large workloads may qualify for negotiated terms. Compare the effective price against actual utilization.'],
      ['Free Tier and other associated charges', 'The PDF describes an older Free Tier model. Current AWS Free Tier benefits differ by account creation date, plan, service, and eligibility. Use the current official terms and Billing console. Some management capabilities, such as IAM or EC2 Auto Scaling, may have no additional service charge while billable resources they manage still accrue charges.'],
      ['Understand transfer charges', 'Data transfer can be priced by direction, destination, and path. Inbound internet transfer is often free, but inter-AZ, cross-Region, onward internet traffic, and processing services can introduce costs. Verify the rate for the exact route before estimating.'],
      ['Total cost of ownership', 'Compare both options over the same period and availability requirements. Include servers, disks, switches, licenses, space, cooling, power, maintenance, operations staff, security, backup, migration, and decommissioning as applicable. Separate one-time and recurring costs. AWS Pricing Calculator estimates service usage, so add internal labor and migration costs separately.']
    ],
    references: [
      ['Eligibility and current Free Tier plans', 'https://aws.amazon.com/free/'],
      ['AWS Pricing Calculator', 'https://calculator.aws/'],
      ['EC2 Reserved Instances', 'https://aws.amazon.com/ec2/pricing/reserved-instances/']
    ],
    explorer: { title: 'Choose a pricing approach', instruction: 'Explore which assumptions matter for each workload.', choices: [
      ['One-week pilot', 'On-Demand avoids a long commitment. Include cleanup and retained storage in the estimate.'],
      ['Stable compute baseline', 'Compare commitments with historical usage. Leave uncertain spikes outside the committed baseline.'],
      ['Growing archive', 'Compare storage class, volume tiers, retrieval charges, retained versions, and data transfer.'],
      ['Move from a server room', 'Compare multi-year total cost. Include migration and training on the cloud side, and power, cooling, network, and support on the current side.']
    ] }
  },
  'aws-infrastructure': {
    objectives: ['Place data centers, zones, Regions, and points of presence in the right relationship', 'Choose a deployment based on failure and latency requirements'],
    sections: [
      ['Inside a physical site', 'Data centers contain servers, storage, network equipment, cooling, and power systems. Physical controls, redundant links, and backup power help limit disruption. An AZ groups one or more physically distinct data centers and connects to other AZs in its Region over private links.'],
      ['Scale and elasticity', 'Scalability is the ability to handle a higher load by adding capacity. Elasticity is the ability to adjust capacity as demand changes, including shrinking again. Resilience also depends on where capacity is placed and whether clients can reach it during a failure.'],
      ['Edge locations and regional edge caches', 'CloudFront can serve a cached response near the viewer. On a miss it may consult a regional edge cache or retrieve from the origin. Points of presence support content delivery and are distinct from Availability Zones where a workload is deployed. Infrastructure counts change, so consult the live AWS map.']
    ],
    explorer: { title: 'Send a request across AWS infrastructure', instruction: 'Select a layer to explore what happens there.', choices: [
      ['Viewer', 'A learner requests a file. Distance and the network path affect latency.'],
      ['Edge cache', 'A cache hit serves the file near the viewer. A miss can travel upstream.'],
      ['Regional cache', 'CloudFront can reuse an object at this layer before contacting the origin.'],
      ['Region and zones', 'The origin runs in a chosen Region. Deploying across AZs can reduce dependence on a single failure domain.']
    ] }
  },
  'aws-services': {
    objectives: ['Group common AWS products by what they do', 'Trace a VPC, subnet, or instance to its scope in the console'],
    sections: [
      ['Storage, compute, and containers', 'S3 stores objects, including archive classes. EBS provides block volumes for EC2 and EFS provides shared file storage. EC2 runs VMs, EC2 Auto Scaling adjusts capacity, Lambda runs functions and Elastic Beanstalk manages app deployment. ECS and EKS orchestrate containers, ECR stores images, and Fargate can run containers without managing host instances.'],
      ['Database and analytics', 'RDS operates relational databases and Aurora is an AWS relational engine compatible with MySQL or PostgreSQL. DynamoDB is a key-value and document database. Redshift supports analytical warehouses. Choose according to query patterns, consistency, and operational needs.'],
      ['Connectivity and delivery', 'VPC defines a private network boundary. ELB spreads traffic, CloudFront caches content, Route 53 handles DNS, and Transit Gateway connects networks through a hub. Direct Connect supplies dedicated connectivity, while Client VPN gives authorized clients an encrypted tunnel.'],
      ['Security, identity, and compliance', 'IAM controls AWS access, Organizations groups accounts, Cognito supports application users, Artifact offers compliance reports, KMS manages encryption keys, and Shield provides DDoS protection.'],
      ['Cost, management, and governance', 'Cost Explorer analyzes spending, Budgets alerts on forecasts or actuals, and detailed usage data is available through Data Exports. CloudWatch tracks metrics and logs, CloudTrail records activity, and Config tracks resource configurations. Trusted Advisor and the Well-Architected Tool support review, and the console and CLI provide access to service operations.'],
      ['Read-only console exploration', 'In an authorized sandbox, open Services and locate IAM, VPC, and EC2. Compare the Region selector across services. Open a VPC to find its subnets and observe that an individual subnet is associated with one AZ. Record what you found without changing anything.']
    ],
    explorer: { title: 'Build a service shortlist', instruction: 'Choose a requirement to reveal a matching service and a nearby alternative.', choices: [
      ['Persist uploads', 'Use S3 for objects. Choose EBS for a block device attached to an instance.'],
      ['Run containers', 'Use ECS or EKS for orchestration, ECR for images, and Fargate where host management is unnecessary.'],
      ['Route traffic', 'Use ELB to distribute requests and Route 53 for DNS. A VPC defines the network boundary.'],
      ['Investigate an API change', 'Use CloudTrail to find the activity and AWS Config to examine recorded configuration changes.'],
      ['Prepare a budget alert', 'Use Budgets for alerts and Cost Explorer to understand which workloads are driving spending.']
    ] }
  },
  'shared-responsibility': {
    objectives: ['Distinguish inherited, shared, and customer-controlled responsibilities', 'Compare self-managed compute, managed databases, and software services'],
    sections: [
      ['What the provider safeguards', 'AWS manages physical access, hardware retirement, underlying firmware and networking, and tenant isolation. Independent reports can document applicable controls. Protecting the facilities is an inherited control for customers.'],
      ['What the workload owner safeguards', 'Customer duties can include application updates, OS maintenance, IAM, firewall rules, data classification and retention, encryption choices, and network traffic protection. Shared controls may exist at multiple layers: AWS patches infrastructure it operates, while customers patch workloads and images they manage.'],
      ['Compare AWS service boundaries', 'On EC2, customers patch an installed database and the guest OS. For a standard RDS managed database, AWS operates the host and provides maintenance mechanisms; customers still set appropriate maintenance policies, manage identities, database settings, schemas, and data. With Lambda, AWS operates the infrastructure and supported managed runtime while the customer maintains application code and dependencies. For SaaS, customers remain responsible for their accounts, data handling, and tenant configuration.']
    ],
    explorer: { title: 'Compare who patches the database', instruction: 'Switch between deployment choices to see the change in ownership.', choices: [
      ['Database on EC2', 'The customer owns guest OS and database application patches. AWS maintains the host and virtualization layer.'],
      ['Standard Amazon RDS', 'AWS operates the host and provides managed maintenance. The customer owns engine and version choices, maintenance settings, access, and data.'],
      ['S3-backed app', 'AWS operates the storage service. The customer manages bucket access, retention, object sensitivity, and application updates.']
    ] }
  },
  'amazon-s3': {
    objectives: ['Identify bucket names, Regions, object keys, and access methods', 'Choose storage classes and estimate storage-related charges'],
    sections: [
      ['Address and protect an object', 'General purpose buckets are regional resources and their names are unique in an AWS partition. A virtual-hosted URL can take the form bucket.s3.region.amazonaws.com/key, with the key URL-encoded where necessary. An endpoint is an address and does not grant permission. The console, CLI, SDKs, and REST API all depend on the caller’s permissions. S3 applies baseline server-side encryption to new uploads, with other options for key controls. Consult current service limits for single-request and multipart uploads.'],
      ['Storage classes and retrieval', 'S3 Standard suits frequently read objects. Intelligent-Tiering moves eligible objects among tiers as access patterns change. Standard-IA suits infrequent access with rapid retrieval, and One Zone-IA suits recreatable data in one AZ. Glacier Instant Retrieval supports low-latency archive reads, Glacier Flexible Retrieval trades retrieval time for cost, and Glacier Deep Archive suits long retention with longer restores. Check minimum duration, monitoring, and retrieval charges.'],
      ['Redundancy, durability, and availability', 'S3 Standard stores redundant data across multiple AZs and is designed for 99.999999999% durability. Durability describes retaining an object, while availability describes being able to access it at a given moment. One Zone-IA has a different failure boundary. Use versioning or replication to address workload risks that storage durability alone does not cover.'],
      ['Scale and use cases', 'Buckets can hold very large object collections without provisioning individual drives. S3 works for media, backups, disaster recovery, static assets, and data ingestion for analytics. A private bucket behind CloudFront can serve static assets without opening direct bucket access.'],
      ['Estimate the total', 'Count average GB-months by class, write and read requests, retrieval and restore charges, optional features, and data transfer. Example: two retained 1 GB versions stored for a full month contribute 2 GB-months. If a Glacier class restores an object, include restore-related charges and any temporary copy. Check current S3 prices for your Region.']
    ],
    references: [
      ['S3 storage classes', 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html'],
      ['Amazon S3 pricing', 'https://aws.amazon.com/s3/pricing/']
    ],
    explorer: { title: 'Choose storage for three workloads', instruction: 'Compare usage and failure tolerance before choosing a storage class.', choices: [
      ['Daily media reads', 'S3 Standard is a baseline for frequent reads. Check request volume and outbound traffic.'],
      ['Rarely read, quickly needed', 'Standard-IA provides rapid access and multi-AZ redundancy. Check retrieval and minimum duration charges.'],
      ['Long-term compliance archive', 'Evaluate Glacier Deep Archive if the allowed recovery time fits. Test restores and calculate retrieval cost.'],
      ['Unknown access pattern', 'Evaluate Intelligent-Tiering, including monitoring fees and which archive tiers are enabled.']
    ] }
  },
  'amazon-ec2': {
    objectives: ['Compare AWS compute options', 'Explain the choices involved in launching an EC2 instance', 'Monitor, resize, protect, and clean up an instance', 'Match EC2 purchasing models to workload requirements'],
    sections: [
      ['Pick a compute model', 'EC2 and Lightsail provide virtual servers. ECS and EKS orchestrate containers, Fargate offers managed container compute, Lambda runs functions, and Elastic Beanstalk manages application deployments. Batch manages job execution, and Outposts supports selected AWS capabilities at a customer site. EC2 fits when you need control of the guest OS for a web server, worker, database, game server, media server, or internal tool.'],
      ['Image and instance type', 'An AMI specifies a launch template for the OS and initial disk content, plus architecture and storage mapping. Reusing an image makes launches repeatable and helps recovery. In t3.small, t identifies the family, 3 the generation, and small the size. Compare general-purpose, compute-, memory-, storage-optimized, and accelerated families for the bottleneck. Compare network throughput, enhanced networking support, and EBS bandwidth when relevant.'],
      ['Network and identity', 'Choose a VPC and subnet, which places the instance in an AZ. A public IPv4 address alone does not create access. Routing, security groups, and the application listener also matter. Attach a least-privilege IAM role through an instance profile if the software needs AWS APIs. The application uses temporary credentials.'],
      ['Bootstrap and storage', 'User data can initialize a fresh instance, for example by enabling a small web service and creating a health page. Its run behavior depends on the image and configuration. Omit secrets. EBS provides persistent block storage, instance store is tied to the host lifecycle, and EFS can provide shared files. S3 provides object storage through APIs. Choose volume capacity and performance separately from the instance size.'],
      ['Tags, firewall, and login', 'Use tags to identify the workload, environment, and owner. Security groups are stateful allow rules: scope port and source to the application. For an approved SSH workflow, the public key can be installed on launch and the operator safeguards the private key. Prefer a managed connection where supported and document whether direct login is needed.'],
      ['Console, CLI, and lifecycle', 'The console shows state, networking, and block-device mappings. The CLI RunInstances operation needs a compatible image, instance type, and network settings. Use named, authorized profiles to select the account and Region. A launched instance moves from pending to running. Stop and start preserves configured persistent volumes for an EBS-backed instance, while instance-store data can be lost. Reboot and terminate have different effects. Verify deletion settings and retained resources after termination.'],
      ['Choose a purchase model', 'On-Demand is flexible for variable work. Savings Plans suit eligible consistent usage, while Reserved Instances depend on their attributes and terms. Spot can be interrupted and works for resilient or restartable jobs. Dedicated Hosts or Dedicated Instances support certain tenancy and licensing requirements. On-Demand Capacity Reservations reserve capacity in an AZ and have their own billing behavior.'],
      ['Lab: observe, test, resize, and clean up', 'Launch a simulated web server with inbound traffic initially blocked and termination protection enabled. Inspect system and instance checks, CloudWatch CPU metrics, and how the console screenshot can help diagnose boot problems. Test HTTP access before and after permitting your training client. Stop and resize the VM, grow the EBS volume, and verify both after restarting. For real EBS growth, the file system may also need extending. Test protection, disable it deliberately, terminate, and verify volume cleanup.'],
      ['Read older purchasing examples carefully', 'The supplied deck includes Scheduled Reserved Instances and describes Spot in terms of bidding. Use the current EC2 purchasing guide for available options and interruption behavior. In current planning, compare flexible On-Demand usage, steady commitments, interruptible Spot, host tenancy, and AZ capacity separately. Billing granularity also depends on the platform and purchasing model.']
    ],
    references: [
      ['EC2 launch settings', 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-instance-wizard.html'],
      ['EC2 purchasing options', 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html'],
      ['EBS volume modification', 'https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html']
    ],
    explorer: { title: 'Build an EC2 launch plan', instruction: 'Inspect each choice before running the lifecycle lab.', choices: [
      ['Image', 'Choose an OS, CPU architecture, and image origin that match your app and support policy.'],
      ['Size', 'Choose CPU, RAM, bandwidth, and acceleration after identifying the bottleneck.'],
      ['Network', 'Pick the Region, VPC, and subnet. Plan routing before selecting public access.'],
      ['IAM role', 'Attach a role granting only the actions and resources the application needs.'],
      ['Bootstrap', 'Use a startup task for repeatable setup. Keep secrets in a managed store.'],
      ['Storage', 'Choose a persistent root volume, planned data volumes, and appropriate deletion settings.'],
      ['Tags', 'Record purpose, owner, and environment with tags.'],
      ['Firewall', 'Permit the required ports from defined sources. Check how the client reaches the subnet.'],
      ['Login', 'Choose an approved connection method and protect any private key material.']
    ] }
  },
  'foundations-review': {
    objectives: ['Combine compute, storage, security, resilience, and cost decisions'],
    sections: [
      ['Explain your design', 'Draw where a document starts, who can write it, where it is stored, what processes it, and how an operator knows the workflow failed. Identify what the provider manages and what the team must test.'],
      ['Review the cost and failure assumptions', 'Estimate hours, storage, requests, and transfer. Then describe what happens if one Availability Zone is unavailable. Check that backups, restoration, and resource cleanup match your design.']
    ],
    explorer: { title: 'Review a document-processing workload', instruction: 'Check the design from four perspectives.', choices: [
      ['Compute', 'Set a size based on measured CPU and memory. Define what an interruption means for an unfinished job.'],
      ['Storage', 'Use separate input and output prefixes and plan retention for both.'],
      ['Security', 'Grant short-lived role credentials and limit writes to the approved prefixes.'],
      ['Cost and resilience', 'Include stored versions and transfer in the estimate. Document the availability assumptions and rehearse cleanup.']
    ] }
  }
}
