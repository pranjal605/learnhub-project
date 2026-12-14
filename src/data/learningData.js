export const learningData = {
    subjects: [
        { id: 'dsa', name: 'Data Structures & Algorithms', color: '#8b5cf6', icon: 'Code2' },
        { id: 'dbms', name: 'DBMS', color: '#3b82f6', icon: 'Database' },
        { id: 'os', name: 'Operating Systems', color: '#f59e0b', icon: 'Cpu' },
        { id: 'cn', name: 'Computer Networks', color: '#ef4444', icon: 'Globe' },
        { id: 'webdev', name: 'Web Development', color: '#10b981', icon: 'FileCode' },
        { id: 'software-eng', name: 'Software Engineering', color: '#ec4899', icon: 'Layers' }
    ],
    dsa: {
        roadmap: [
            { id: 'complexity', name: 'Complexity Analysis', level: 'Easy' },
            { id: 'arrays', name: 'Arrays & Strings', level: 'Easy' },
            { id: 'linked-list', name: 'Linked Lists', level: 'Medium' },
            { id: 'stack-queue', name: 'Stacks & Queues', level: 'Medium' },
            { id: 'trees', name: 'Trees & BST', level: 'Hard' },
            { id: 'graphs', name: 'Graphs', level: 'Hard' },
            { id: 'dp', name: 'Dynamic Programming', level: 'Hard' }
        ],
        topics: [
            { id: 'complexity', name: 'Time & Space Complexity', difficulty: 'Easy' },
            { id: 'recursion', name: 'Recursion', difficulty: 'Medium' },
            { id: 'arrays', name: 'Arrays', difficulty: 'Easy' },
            { id: 'strings', name: 'Strings', difficulty: 'Easy' },
            { id: 'linked-list', name: 'Linked List', difficulty: 'Medium' },
            { id: 'stack', name: 'Stack', difficulty: 'Medium' },
            { id: 'queue', name: 'Queue', difficulty: 'Medium' },
            { id: 'trees', name: 'Trees', difficulty: 'Hard' },
            { id: 'graphs', name: 'Graphs', difficulty: 'Hard' },
            { id: 'dp', name: 'Dynamic Programming', difficulty: 'Hard' }
        ]
    },
    dbms: {
        topics: [
            { id: 'intro', name: 'Introduction to DBMS', difficulty: 'Easy' },
            { id: 'sql', name: 'SQL Queries', difficulty: 'Medium' },
            { id: 'normalization', name: 'Normalization', difficulty: 'Hard' },
            { id: 'transactions', name: 'Transactions', difficulty: 'Hard' }
        ]
    },
    webdev: {
        topics: [
            { id: 'html-css', name: 'HTML & CSS', difficulty: 'Easy' },
            { id: 'js-basics', name: 'JavaScript Basics', difficulty: 'Medium' },
            { id: 'react', name: 'React Fundamentals', difficulty: 'Hard' }
        ]
    }
};

export const resourcesData = {
    'arrays': [
        { id: 1, creator: 'Striver', title: 'Arrays Series', difficulty: 'Beginner', duration: '10 videos', url: 'https://youtube.com/playlist?list=PLgUwDviBHe0rPG3Ictpu74YWBQ1CaBkm2' },
        { id: 2, creator: 'Love Babbar', title: 'DSA Series: Arrays', difficulty: 'Beginner', duration: '5 videos', url: 'https://youtube.com/playlist?list=PLDzeHZWIZsTryvtXdMr6tPh4IDuxB7pue' }
    ],
    'sql': [
        { id: 1, creator: 'Kudvenkat', title: 'SQL Server Tutorial', difficulty: 'Beginner', duration: 'Playlist', url: 'https://youtube.com/playlist?list=PL08903FB7ACA1C2FB' },
        { id: 2, creator: 'FreeCodeCamp', title: 'SQL Course for Beginners', difficulty: 'Beginner', duration: '4 hours', url: 'https://youtu.be/HXV3zeQKqGY' }
    ],
    'react': [
        { id: 1, creator: 'Codevolution', title: 'ReactJS Tutorial', difficulty: 'Beginner', duration: 'Playlist', url: 'https://youtube.com/playlist?list=PLC3y8-rFHvwgg3vaYJgHGnModB54rxOk3' },
        { id: 2, creator: 'Academind', title: 'React - The Complete Guide', difficulty: 'Intermediate', duration: 'Playlist', url: 'https://youtube.com/playlist?list=PL55RiY5tL5ve3K6XfU_mNUn61L86PzW7G' }
    ]
};

export const quizData = {
    'arrays': [
        { id: 1, question: 'What is the time complexity of accessing an element in an array by index?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'], correct: 0, explanation: 'Arrays provide constant-time access because elements are stored in contiguous memory.' },
        { id: 2, question: 'Which index represents the third element in a zero-indexed array?', options: ['1', '2', '3', '4'], correct: 1, explanation: 'In a zero-indexed array, the first element is at index 0, the second at 1, and the third at 2.' }
    ],
    'sql': [
        { id: 1, question: 'Which SQL statement is used to extract data from a database?', options: ['GET', 'OPEN', 'EXTRACT', 'SELECT'], correct: 3, explanation: 'The SELECT statement is used to query data from a database.' },
        { id: 2, question: 'In SQL, how do you select all columns from a table named "Persons"?', options: ['SELECT * FROM Persons', 'SELECT [all] FROM Persons', 'SELECT Persons', 'SELECT *.Persons'], correct: 0, explanation: 'The asterisk (*) is a wildcard used to select all columns.' }
    ],
    'react': [
        { id: 1, question: 'What is a key benefit of using React?', options: ['Direct DOM manipulation', 'Component-based architecture', 'No state management', 'Static HTML generation'], correct: 1, explanation: 'React uses a component-based architecture which promotes reusability and maintainability.' },
        { id: 2, question: 'What hook is used to manage state in a functional component?', options: ['useContext', 'useEffect', 'useState', 'useReducer'], correct: 2, explanation: 'The useState hook allows functional components to have local state.' }
    ]
};
