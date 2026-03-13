import { create } from 'zustand';

type Department = 'Ministry of Health' | 'Ministry of Agriculture' | 'Ministry of Education';
type Role = 'Admin' | 'Viewer';

interface TenantState {
  department: Department;
  role: Role;
  themeClass: string;
  setDepartment: (dept: Department) => void;
  setRole: (role: Role) => void;
}

const themeMap: Record<Department, string> = {
  'Ministry of Health': 'theme-blue',
  'Ministry of Agriculture': 'theme-green',
  'Ministry of Education': 'theme-orange',
};

export const useTenantStore = create<TenantState>((set) => ({
  department: 'Ministry of Agriculture',
  role: 'Viewer',
  themeClass: themeMap['Ministry of Agriculture'],
  setDepartment: (dept) =>
    set({ department: dept, themeClass: themeMap[dept] }),
  setRole: (role) => set({ role }),
}));
