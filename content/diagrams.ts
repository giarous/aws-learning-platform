export interface Diagram {
  title: string
  description: string
  layers: { label: string; nodes: string[] }[]
}

export const diagrams: Partial<Record<string, Diagram>> = {
  'introduction-to-computing': {
    title: 'What happens on your device',
    description: 'An application asks the operating system for resources. The operating system manages the hardware. The network interface reaches other devices.',
    layers: [
      { label: 'Software', nodes: ['Application', 'Operating system'] },
      { label: 'Hardware on the motherboard', nodes: ['CPU', 'RAM', 'Storage', 'Network interface'] },
      { label: 'Beyond the device', nodes: ['Local network', 'Remote service'] }
    ]
  },
  'basic-computing-concepts': {
    title: 'Two guests on one physical host',
    description: 'Separate guest systems run on virtual hardware supplied by the hypervisor.',
    layers: [
      { label: 'Guest systems', nodes: ['VM: web app', 'VM: background job'] },
      { label: 'Virtualization', nodes: ['Hypervisor'] },
      { label: 'Physical host', nodes: ['CPU and RAM', 'Storage', 'Network'] }
    ]
  },
  'what-is-cloud-computing': {
    title: 'What the customer typically operates',
    description: 'The managed boundary shifts by service model. Customers still manage their access and use of their data across models.',
    layers: [
      { label: 'IaaS', nodes: ['Guest OS', 'Runtime', 'Application', 'Access and data'] },
      { label: 'PaaS', nodes: ['Application', 'Access and data'] },
      { label: 'SaaS', nodes: ['Tenant settings', 'Access and data'] }
    ]
  },
  'what-is-aws': {
    title: 'A web service request and result',
    description: 'The client sends a structured request to an API endpoint. The service processes it and returns a structured result.',
    layers: [
      { label: 'Client', nodes: ['Request: look up inventory'] },
      { label: 'Web service', nodes: ['Endpoint', 'Application', 'Data store'] },
      { label: 'Response', nodes: ['Status', 'Data or error'] }
    ]
  },
  'aws-infrastructure': {
    title: 'Where a CloudFront request can go',
    description: 'A cache hit can end at the edge. A miss can go upstream to a regional cache or to the origin. This example places an origin across two Availability Zones.',
    layers: [
      { label: 'Viewer', nodes: ['Browser'] },
      { label: 'Content delivery network', nodes: ['Edge location', 'Regional edge cache'] },
      { label: 'Origin Region', nodes: ['Availability Zone A', 'Availability Zone B'] }
    ]
  },
  'shared-responsibility': {
    title: 'Security boundaries for a web application',
    description: 'The customer controls their application, policies, and data. A provider-managed service can move some operating responsibilities to AWS.',
    layers: [
      { label: 'Customer-controlled', nodes: ['Application', 'Identity and data access', 'Firewall configuration'] },
      { label: 'Depends on the service', nodes: ['Guest OS', 'Database engine', 'Runtime'] },
      { label: 'AWS-operated', nodes: ['Physical facilities', 'Network and hosts', 'Virtualization'] }
    ]
  },
  'amazon-s3': {
    title: 'How an S3 object is addressed and stored',
    description: 'Access is evaluated at the bucket and object boundary. Regional storage classes can distribute data across Availability Zones, while One Zone classes have a different boundary.',
    layers: [
      { label: 'Client', nodes: ['Authorized S3 request'] },
      { label: 'Regional bucket', nodes: ['Bucket name', 'Object key', 'Version ID'] },
      { label: 'Example multi-AZ class', nodes: ['Availability Zone A', 'Availability Zone B', 'Availability Zone C'] }
    ]
  },
  'amazon-ec2': {
    title: 'Connections to a web server',
    description: 'The client reaches the web server through the allowed network path. The instance can use an IAM role for AWS API access. The root volume is attached block storage.',
    layers: [
      { label: 'Client', nodes: ['Browser'] },
      { label: 'VPC and subnet', nodes: ['Route', 'Security group', 'EC2 instance'] },
      { label: 'Attached and authorized resources', nodes: ['EBS root volume', 'IAM instance profile'] }
    ]
  }
}
