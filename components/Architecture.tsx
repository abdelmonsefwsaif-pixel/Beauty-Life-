
import React from 'react';
import { Database, Server, Cloud, Shield, Cpu, Layout, Languages, CreditCard } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

const Architecture: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  const sections = [
    {
      title: "Full System Architecture",
      icon: <Server className="text-indigo-600" />,
      content: `Built on a microservices foundation using a Cloud-Native approach. 
      - Frontend: Next.js (React) for SEO and high performance.
      - Mobile: React Native for cross-platform iOS & Android.
      - API Gateway: GraphQL or RESTful Node.js (NestJS) microservices.
      - Storage: AWS S3 or Google Cloud Storage with CDN (CloudFront) for 1TB+ assets.
      - Cache: Redis for session and product metadata caching.`
    },
    {
      title: "Database Structure",
      icon: <Database className="text-emerald-600" />,
      content: `Hybrid SQL/NoSQL Approach:
      - PostgreSQL: Relational data (Orders, Transactions, Users, Multi-vendor profiles).
      - MongoDB/Elasticsearch: Product catalog (Rich metadata, SEO fields, variants).
      - Redis: Real-time inventory levels and cart state.`
    },
    {
      title: "Deployment & Scaling",
      icon: <Cloud className="text-blue-600" />,
      content: `Kubernetes (K8s) Orchestration:
      - Multi-region deployment for low latency.
      - Horizontal Pod Autoscaling (HPA) for peak sales events.
      - CI/CD: Automated pipelines using GitHub Actions or Jenkins.`
    },
    {
      title: "AI Integration (Gemini)",
      icon: <Cpu className="text-purple-600" />,
      content: `Gemini 3 Pro for advanced features:
      - Smart Search: Natural language product discovery.
      - Personalization: Real-time user behavior analysis for recommendations.
      - Admin AI: Automatic SEO copywriting and image alt-text generation.`
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold">{t.architecture}</h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Technical specifications for a scalable, high-performance multi-vendor ecosystem.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sections.map((section, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-gray-50 rounded-xl">{section.icon}</div>
              <h3 className="text-xl font-bold">{section.title}</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white p-12 rounded-3xl space-y-8">
        <div className="flex items-center gap-4">
          <Shield className="text-indigo-400" />
          <h3 className="text-2xl font-bold">Security & Compliance</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-400">Authentication</h4>
            <p className="text-slate-400">OTP via SMS/Email, OAuth 2.0 Social Login (Apple/Google/FB).</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-400">Payments</h4>
            <p className="text-slate-400">PCI-DSS compliant integrations with Stripe, Adyen, and Apple Pay.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-400">Data Storage</h4>
            <p className="text-slate-400">AES-256 encryption at rest, TLS 1.3 for all data in transit.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-400">RTL/Global</h4>
            <p className="text-slate-400">Full i18next implementation with dynamic LTR/RTL switching.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Architecture;
