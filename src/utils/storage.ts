export interface User {
  id: string;
  firstName: string;
  lastName: string;
  uniqueCode: string;
  createdAt: string;
}

export interface Question {
  id: string;
  questionText: string;
  imageUrl?: string;
  subject: 'math' | 'history' | 'native_language' | 'english' | 'physics';
  isMandatory: boolean;
  options: string[];
  correctAnswer: number;
  orderNumber: number;
}

export interface Test {
  id: string;
  title: string;
  description: string;
  timeLimitMinutes: number;
  isActive: boolean;
  questions: Question[];
  createdAt: string;
}

export interface TestResult {
  id: string;
  userId: string;
  testId: string;
  answers: Record<string, number>;
  score: number;
  completedAt: string;
  userCode: string;
  userName: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  isLive: boolean;
  schedule?: string;
}

const STORAGE_KEYS = {
  USERS: 'olympiad_users',
  TESTS: 'olympiad_tests',
  RESULTS: 'olympiad_results',
  COURSES: 'olympiad_courses',
  CURRENT_USER: 'olympiad_current_user',
};

export const generateUniqueCode = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'OLYMP-';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

export const storage = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : [];
  },

  saveUser: (user: User): void => {
    const users = storage.getUsers();
    users.push(user);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  getUserByCode: (code: string): User | undefined => {
    const users = storage.getUsers();
    return users.find((u) => u.uniqueCode === code);
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },

  setCurrentUser: (user: User | null): void => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  getTests: (): Test[] => {
    const data = localStorage.getItem(STORAGE_KEYS.TESTS);
    return data ? JSON.parse(data) : [];
  },

  saveTest: (test: Test): void => {
    const tests = storage.getTests();
    const index = tests.findIndex((t) => t.id === test.id);
    if (index >= 0) {
      tests[index] = test;
    } else {
      tests.push(test);
    }
    localStorage.setItem(STORAGE_KEYS.TESTS, JSON.stringify(tests));
  },

  deleteTest: (testId: string): void => {
    const tests = storage.getTests().filter((t) => t.id !== testId);
    localStorage.setItem(STORAGE_KEYS.TESTS, JSON.stringify(tests));
  },

  getTestById: (id: string): Test | undefined => {
    return storage.getTests().find((t) => t.id === id);
  },

  getResults: (): TestResult[] => {
    const data = localStorage.getItem(STORAGE_KEYS.RESULTS);
    return data ? JSON.parse(data) : [];
  },

  saveResult: (result: TestResult): void => {
    const results = storage.getResults();
    results.push(result);
    localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(results));
  },

  getResultsByCode: (code: string): TestResult[] => {
    return storage.getResults().filter((r) => r.userCode === code);
  },

  getCourses: (): Course[] => {
    const data = localStorage.getItem(STORAGE_KEYS.COURSES);
    return data ? JSON.parse(data) : [];
  },

  saveCourse: (course: Course): void => {
    const courses = storage.getCourses();
    const index = courses.findIndex((c) => c.id === course.id);
    if (index >= 0) {
      courses[index] = course;
    } else {
      courses.push(course);
    }
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
  },

  deleteCourse: (courseId: string): void => {
    const courses = storage.getCourses().filter((c) => c.id !== courseId);
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
  },

  initializeSampleData: (): void => {
    if (storage.getTests().length === 0) {
      const sampleTest: Test = {
        id: '1',
        title: 'DTM Practice Test 2024',
        description: 'Comprehensive test covering all subjects',
        timeLimitMinutes: 120,
        isActive: true,
        createdAt: new Date().toISOString(),
        questions: [
          {
            id: 'q1',
            questionText: 'What is 15 × 12?',
            subject: 'math',
            isMandatory: true,
            options: ['150', '180', '200', '175'],
            correctAnswer: 1,
            orderNumber: 1,
          },
          {
            id: 'q2',
            questionText: 'When did Uzbekistan gain independence?',
            subject: 'history',
            isMandatory: true,
            options: ['1989', '1991', '1992', '1990'],
            correctAnswer: 1,
            orderNumber: 2,
          },
          {
            id: 'q3',
            questionText: 'Choose the correct word: "Men maktabga ___"',
            subject: 'native_language',
            isMandatory: true,
            options: ['boraman', 'boramiz', 'boradi', 'borasiz'],
            correctAnswer: 0,
            orderNumber: 3,
          },
        ],
      };
      storage.saveTest(sampleTest);
    }

    if (storage.getCourses().length === 0) {
      const sampleCourses: Course[] = [
        {
          id: 'c1',
          title: 'Advanced Mathematics',
          description: 'Comprehensive math preparation for DTM',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          isLive: false,
          schedule: 'Mon, Wed, Fri - 3:00 PM',
        },
        {
          id: 'c2',
          title: 'English Language Mastery',
          description: 'Build strong English foundation',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          isLive: true,
          schedule: 'Tue, Thu - 4:00 PM',
        },
      ];
      sampleCourses.forEach((course) => storage.saveCourse(course));
    }
  },
};
