'use client';

'use client';

import { FiUsers, FiDollarSign, FiActivity, FiTrendingUp } from 'react-icons/fi';
import Image from 'next/image';
import { DashboardCard } from '../../components/dashboard/dashboard-card';
// import { DashboardCard } from '../../../../components/dashboard/dashboard-card';
// import { DashboardCard } from '../components/dashboard/dashboard-card'; 


export default function DashboardPage() {
  const stats = [
    {
      title: 'Total Customers',
      value: '1,234',
      change: '+12.5%',
      isPositive: true,
      icon: <FiUsers className="w-6 h-6 text-blue-500" />,
    },
    {
      title: 'Revenue',
      value: '$34,567',
      change: '+8.2%',
      isPositive: true,
      icon: <FiDollarSign className="w-6 h-6 text-green-500" />,
    },
    {
      title: 'Active Projects',
      value: '24',
      change: '-2',
      isPositive: false,
      icon: <FiActivity className="w-6 h-6 text-amber-500" />,
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '+0.5%',
      isPositive: true,
      icon: <FiTrendingUp className="w-6 h-6 text-purple-500" />,
    },
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="mb-4 md:mb-0">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Welcome back! Here&apos;s what&apos;s happening with your business.</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm md:text-base">
            Generate Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <DashboardCard key={index}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-2xl font-semibold">{stat.value}</p>
                <div className={`flex items-center mt-1 ${stat.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.change}
                </div>
              </div>
              <div className="p-3 rounded-full bg-opacity-20 bg-gray-200">
                {stat.icon}
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center p-4">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
            className="w-4 h-4"
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates/next.js"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
