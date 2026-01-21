
export enum UserRole {
  TEACHER = 'Guru',
  ADMIN = 'Admin'
}

export type Position = 
  | 'PENGETUA'
  | 'PENOLONG KANAN PENTADBIRAN'
  | 'PENOLONG KANAN HAL EHWAL MURID'
  | 'PENOLONG KANAN KOKURIKULUM'
  | 'GURU CEMERLANG'
  | 'GURU KANAN MATA PELAJARAN'
  | 'KETUA PANITIA'
  | 'GURU SUBJEK';

export type ArabicSubject = 
  | 'LUGHAH ARABIAH MU\'ASIRAH'
  | 'USULUDDIN'
  | 'SYARIAH'
  | 'ADAB WAL BALAGHAH'
  | 'MANAHIJ ULUM ISLAMIYAH'
  | 'KELAS KEMAHIRAN QURAN';

export interface UserProfile {
  id: string;
  name: string; // Username for login
  fullName?: string; // Real name for documents
  password?: string;
  role: UserRole;
  position?: Position;
  majorSubject?: ArabicSubject;
  minorSubjects?: ArabicSubject[];
  optionalSubject?: string;
  profilePicture?: string; // Base64 or URL
  email?: string;
  phone?: string;
  isBanned?: boolean;
  accessCount?: number;
}

export interface SchoolProfile {
  name: string;
  code: string;
  address: string;
  principal: string;
  logoUrl?: string;
}

export interface ERPH {
  id: string;
  teacherId: string;
  teacherName: string;
  teacherPosition?: Position;
  week: number;
  date: string;
  day: string;
  class: string;
  startTime: string;
  endTime: string;
  subject: string;
  
  // Curriculum
  topic: string;
  subTopic: string;
  contentStandard: string;
  learningStandard: string;
  skills: string;

  // AI Generated
  objectives: string[]; // 3 objectives
  induction: string;
  activities: string[]; // 3 activities
  conclusion: string;
  
  // BBM
  bbm: string[];
  bbmOther?: string;

  // Reflection
  studentsPresent: number;
  studentsTotal: number;
  reflectionText: string;
  defermentReason?: string;

  status: 'Draft' | 'Sent' | 'Approved' | 'Rejected';
  verifiedBy?: string;
  verifiedPosition?: Position;
  verificationDate?: string;
  createdAt: string;
}
