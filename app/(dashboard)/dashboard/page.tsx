'use client';

import * as React from 'react';
import { useTenantStore } from '@/store/useTenantStore';
import { VirtualDataGrid } from '@/components/grid/VirtualDataGrid';
import { GridSkeleton } from '@/components/grid/GridSkeleton';
import { AIInsightPanel } from '@/components/ai/AIInsightPanel';

// MOCK DATA GENERATORS (generating large sets client-side to demo perf)
const generateData = (tenant: string) => {
  const rows = [];
  if (tenant === 'Ministry of Agriculture') {
    for (let i = 0; i < 5000; i++) {
      rows.push({
        id: `AGR-${i}`,
        state: ['Punjab', 'Haryana', 'UP', 'MP', 'Maharashtra'][Math.floor(Math.random() * 5)],
        crop: ['Wheat', 'Rice', 'Sugarcane', 'Cotton'][Math.floor(Math.random() * 4)],
        yield: Math.floor(Math.random() * 10000) + 1000,
        year: 2024 - Math.floor(Math.random() * 5),
        status: Math.random() > 0.5 ? 'Optimal' : 'Needs Review',
      });
    }
  } else if (tenant === 'Ministry of Health') {
    for (let i = 0; i < 5000; i++) {
      rows.push({
        id: `HLT-${i}`,
        region: ['North', 'South', 'East', 'West'][Math.floor(Math.random() * 4)],
        facility: ['Primary', 'Secondary', 'Tertiary'][Math.floor(Math.random() * 3)],
        patients: Math.floor(Math.random() * 50000) + 500,
        bedsAvailable: Math.floor(Math.random() * 500),
        status: Math.random() > 0.8 ? 'Critical' : 'Stable',
      });
    }
  } else {
    for (let i = 0; i < 5000; i++) {
      rows.push({
        id: `EDU-${i}`,
        district: ['Dist-A', 'Dist-B', 'Dist-C', 'Dist-D'][Math.floor(Math.random() * 4)],
        level: ['Primary', 'Middle', 'High'][Math.floor(Math.random() * 3)],
        enrollment: Math.floor(Math.random() * 2000) + 100,
        dropoutRate: (Math.random() * 10).toFixed(2) + '%',
        status: Math.random() > 0.5 ? 'Improving' : 'Declining',
      });
    }
  }
  return rows;
};

// COLUMN DEF GENERATOR
const getColumns = (tenant: string) => {
  if (tenant === 'Ministry of Agriculture') return [
    { accessorKey: 'id', header: 'Record ID', size: 100 },
    { accessorKey: 'state', header: 'State', size: 150 },
    { accessorKey: 'crop', header: 'Crop Type', size: 150 },
    { accessorKey: 'yield', header: 'Est. Yield (Tons)', size: 150 },
    { accessorKey: 'year', header: 'Year', size: 100 },
    { accessorKey: 'status', header: 'Analysis Status', size: 150 },
  ];
  if (tenant === 'Ministry of Health') return [
    { accessorKey: 'id', header: 'Facility ID', size: 100 },
    { accessorKey: 'region', header: 'Region', size: 150 },
    { accessorKey: 'facility', header: 'Facility Type', size: 150 },
    { accessorKey: 'patients', header: 'Admitted Patients', size: 180 },
    { accessorKey: 'bedsAvailable', header: 'Free Beds', size: 120 },
    { accessorKey: 'status', header: 'Capacity Status', size: 150 },
  ];
  return [
    { accessorKey: 'id', header: 'School ID', size: 100 },
    { accessorKey: 'district', header: 'District', size: 150 },
    { accessorKey: 'level', header: 'Education Level', size: 150 },
    { accessorKey: 'enrollment', header: 'Enrolled Students', size: 180 },
    { accessorKey: 'dropoutRate', header: 'Dropout %', size: 120 },
    { accessorKey: 'status', header: 'Trend', size: 150 },
  ];
};

export default function DashboardPage() {
  const { department } = useTenantStore();
  const [isClient, setIsClient] = React.useState(false);

  // Avoid hydration mismatch logic for the huge mocked dataset
  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const data = React.useMemo(() => generateData(department), [department]);
  const columns = React.useMemo(() => getColumns(department), [department]);

  if (!isClient) {
    return (
      <div className="p-6 h-full">
        <GridSkeleton />
      </div>
    );
  }

  return (
    <div className="p-6 h-full flex gap-6">
      <div className="flex-1 overflow-hidden">
        <div className="mb-4">
          <h2 className="text-2xl font-bold">{department} Analytics</h2>
          <p className="text-gray-400 text-sm mt-1">Real-time telemetry and intelligence.</p>
        </div>
        <div className="h-[calc(100%-80px)]">
          <VirtualDataGrid data={data} columns={columns} />
        </div>
      </div>
      
      {/* Side AI Panel logic integrated next */}
      <div className="w-96 flex-shrink-0">
        <AIInsightPanel dataContext={data.slice(0, 10)} />
      </div>
    </div>
  );
}
