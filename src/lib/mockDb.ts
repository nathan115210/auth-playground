import type { MockUserRecord } from '@/types/app';

export const INITIAL_USERS: Record<string, MockUserRecord> = {
  'demo@example.com': {
    id: 'usr_001',
    username: 'sarahconnor',
    email: 'demo@example.com',
    password: 'password123',
    bio: 'Cyberdyne defense coordinator & technology explorer. Interested in security, privacy, and building scalable reactive frontends.',
    avatarColor: 'from-indigo-500 to-purple-600',
    joinDate: 'May 2026',
    role: 'Security Analyst',
  },
  'john@doe.com': {
    id: 'usr_002',
    username: 'johndoe',
    email: 'john@doe.com',
    password: 'securepassword',
    bio: 'Frontend designer and open-source enthusiast. Building sleek UI layouts and exploring real-time web applications.',
    avatarColor: 'from-emerald-500 to-teal-600',
    joinDate: 'March 2026',
    role: 'UI Designer',
  },
};

export const AVATAR_GRADIENTS = [
  'from-pink-500 to-rose-600',
  'from-purple-500 to-indigo-600',
  'from-blue-500 to-cyan-600',
  'from-emerald-500 to-teal-600',
  'from-amber-500 to-orange-600',
];

export function getInitials(name: string): string {
  if (!name) return '??';
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}
