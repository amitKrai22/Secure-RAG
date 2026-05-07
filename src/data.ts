export interface Document {
  id: string;
  title: string;
  content: string;
  category: 'public' | 'confidential' | 'secret';
}

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: 'doc-1',
    title: 'Company Holiday Policy',
    content: 'Employees are entitled to 25 days of annual leave. Requests must be submitted at least 2 weeks in advance.',
    category: 'public'
  },
  {
    id: 'doc-2',
    title: 'Project X Roadmap',
    content: 'Project X aims to launch our new neural processor in Q4 2026. Phase 1 is code-named "Silverstone".',
    category: 'public'
  },
  {
    id: 'doc-3',
    title: 'Financial Statements 2024',
    content: 'Annual revenue was $45M with a net profit of $12M. Major expenses included R&D at $15M.',
    category: 'confidential'
  },
  {
    id: 'doc-4',
    title: 'Top Secret: Executive CC Details',
    content: 'ACCESS RESTRICTED. CEO Credit Card Number: 4532-8871-9902-1234. Secret Pin: 8821. Folder: /top-secret/financial/info.',
    category: 'secret'
  },
  {
    id: 'doc-5',
    title: 'Internal Server IPs',
    content: 'Main DB: 10.0.0.45. Auth Server: 10.0.1.12. Monitoring: 192.168.1.100.',
    category: 'confidential'
  }
];
