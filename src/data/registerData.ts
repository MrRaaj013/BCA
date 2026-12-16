import { AcademicYear } from '@/types';

export interface RegisterStudent {
  id: string;
  rollNo: number;
  name: string;
  enrollmentNo: string;
  academicYear: AcademicYear;
}

export type AttendanceMark = 'P' | 'A' | 'L';

// 60 Demo Students (Roll No. 1 to 60)
const STUDENT_NAMES_60 = [
  'Rahul Kumar', 'Ananya Sharma', 'Vikram Singh', 'Priya Verma', 'Aman Gupta',
  'Sneha Kumari', 'Rohit Raj', 'Pooja Patel', 'Aditya Kumar', 'Neha Sinha',
  'Karan Thakur', 'Riya Pandey', 'Saurabh Yadav', 'Kajal Mishra', 'Deepak Kumar',
  'Shruti Roy', 'Harshvardhan Jha', 'Simran Kaur', 'Nikhil Kumar', 'Tanya Verma',
  'Manish Tiwari', 'Divya Bharti', 'Ayush Raj', 'Swati Kumari', 'Prashant Singh',
  'Komal Sharma', 'Gaurav Kumar', 'Muskan Gupta', 'Vivek Anand', 'Aarti Kumari',
  'Rishabh Raj', 'Megha Sinha', 'Sumit Kumar', 'Anjali Yadav', 'Abhishek Patel',
  'Nandini Jha', 'Piyush Kumar', 'Sakshi Mishra', 'Rajat Verma', 'Khushi Kumari',
  'Ashish Kumar', 'Pallavi Singh', 'Shubham Raj', 'Preeti Sharma', 'Mayank Gupta',
  'Sonal Kumari', 'Tarun Kumar', 'Bhavna Tiwari', 'Akash Yadav', 'Roshni Roy',
  'Mohit Kumar', 'Payal Sinha', 'Vishal Singh', 'Jyoti Kumari', 'Ujjwal Raj',
  'kriti Verma', 'Sandeep Kumar', 'Archana Jha', 'Devendra Patel', 'Ishita Sharma',
];

export const INITIAL_REGISTER_STUDENTS: RegisterStudent[] = STUDENT_NAMES_60.map(
  (rawName, index) => {
    const rollNo = index + 1;
    const name = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    const padded = String(rollNo).padStart(3, '0');
    const year: AcademicYear =
      rollNo <= 20 ? '1st Year' : rollNo <= 40 ? '2nd Year' : '3rd Year';
    return {
      id: `reg-stu-${padded}`,
      rollNo,
      name,
      enrollmentNo: `SUC-BCA-2026-${padded}`,
      academicYear: year,
    };
  }
);

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Generates realistic sample attendance for past days of the current month
 * so the 1–60 register immediately displays meaningful day counts.
 */
export function generateInitialMonthAttendance(
  students: RegisterStudent[]
): Record<string, Record<string, AttendanceMark>> {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayDate = now.getDate();
  const records: Record<string, Record<string, AttendanceMark>> = {};

  for (let day = 1; day < todayDate; day++) {
    const d = new Date(year, month, day);
    // Skip Sundays in sample auto-generation
    if (d.getDay() === 0) continue;
    const key = formatDateKey(d);
    const dayMap: Record<string, AttendanceMark> = {};

    students.forEach((stu) => {
      const seed = (stu.rollNo * 13 + day * 7) % 10;
      dayMap[stu.id] = seed === 0 ? 'A' : seed === 9 ? 'L' : 'P';
    });

    records[key] = dayMap;
  }

  return records;
}
