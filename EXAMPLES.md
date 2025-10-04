# 📚 Code Examples and Usage Guide

This document provides practical examples of how to use the app's services and components.

## 🔐 Authentication Examples

### Sign Up a New User

```javascript
import { signUp } from './src/services/authService';

// Student signup
const createStudent = async () => {
  try {
    const user = await signUp(
      'student@example.com',
      'password123',
      'John Doe',
      'student',
      'CS101'
    );
    console.log('Student created:', user.uid);
  } catch (error) {
    console.error('Signup error:', error.message);
  }
};

// Teacher signup
const createTeacher = async () => {
  try {
    const user = await signUp(
      'teacher@example.com',
      'password123',
      'Jane Smith',
      'teacher',
      'CS101'
    );
    console.log('Teacher created:', user.uid);
  } catch (error) {
    console.error('Signup error:', error.message);
  }
};
```

### Sign In

```javascript
import { signIn } from './src/services/authService';

const login = async () => {
  try {
    const user = await signIn('student@example.com', 'password123');
    console.log('Logged in:', user.email);
  } catch (error) {
    console.error('Login error:', error.message);
  }
};
```

### Get User Role

```javascript
import { getUserRole } from './src/services/authService';

const checkRole = async (userId) => {
  try {
    const userData = await getUserRole(userId);
    console.log('User role:', userData.role);
    console.log('Class ID:', userData.classId);
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

## 📊 Attendance Examples

### Mark Attendance (Teacher)

```javascript
import { createAttendanceSession } from './src/services/firestoreService';

const markAttendance = async () => {
  const records = [
    { studentId: 'student1_uid', status: 'present' },
    { studentId: 'student2_uid', status: 'absent' },
    { studentId: 'student3_uid', status: 'late' },
  ];

  try {
    const sessionId = await createAttendanceSession('CS101', records);
    console.log('Attendance marked:', sessionId);
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Get Attendance Records

```javascript
import { getAttendanceByClass } from './src/services/firestoreService';

const viewAttendance = async () => {
  try {
    const records = await getAttendanceByClass('CS101');
    console.log('Total sessions:', records.length);
    records.forEach(session => {
      console.log('Date:', session.date);
      console.log('Records:', session.records);
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Calculate Attendance Percentage

```javascript
import { getStudentAttendancePercentage } from './src/services/firestoreService';

const checkMyAttendance = async (studentId) => {
  try {
    const percentage = await getStudentAttendancePercentage('CS101', studentId);
    console.log('Attendance:', percentage + '%');
    
    if (percentage >= 75) {
      console.log('✅ Good attendance!');
    } else {
      console.log('⚠️ Attendance below 75%');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

## 📝 Marks Examples

### Upload Marks (Teacher)

```javascript
import { uploadMarks } from './src/services/firestoreService';

const addMarks = async () => {
  const records = [
    { studentId: 'student1_uid', marks: '85' },
    { studentId: 'student2_uid', marks: '92' },
    { studentId: 'student3_uid', marks: '78' },
  ];

  try {
    const assessmentId = await uploadMarks('CS101', 'Mathematics', records);
    console.log('Marks uploaded:', assessmentId);
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Get Marks

```javascript
import { getMarksByClass } from './src/services/firestoreService';

const viewMarks = async () => {
  try {
    const marks = await getMarksByClass('CS101');
    marks.forEach(assessment => {
      console.log('Subject:', assessment.subject);
      console.log('Records:', assessment.records);
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

## 📅 Events Examples

### Create Event (Teacher)

```javascript
import { createEvent } from './src/services/firestoreService';

const addEvent = async () => {
  try {
    const eventId = await createEvent(
      'CS101',
      'Mid-term Exam',
      'Mathematics mid-term examination. Chapters 1-5.',
      '2024-12-15'
    );
    console.log('Event created:', eventId);
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Get Events

```javascript
import { getEventsByClass } from './src/services/firestoreService';

const viewEvents = async () => {
  try {
    const events = await getEventsByClass('CS101');
    events.forEach(event => {
      console.log('Title:', event.title);
      console.log('Date:', event.date);
      console.log('Description:', event.description);
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Delete Event

```javascript
import { deleteEvent } from './src/services/firestoreService';

const removeEvent = async (eventId) => {
  try {
    await deleteEvent(eventId);
    console.log('Event deleted');
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

## 📄 Documents Examples

### Upload Document (Teacher)

```javascript
import { uploadClassDocument } from './src/services/storageService';
import { createDocument } from './src/services/firestoreService';

const uploadFile = async (file, teacherId) => {
  try {
    // Upload to Storage
    const downloadURL = await uploadClassDocument(
      file,
      'CS101',
      'lecture_notes.pdf'
    );
    
    // Create Firestore record
    const docId = await createDocument(
      'CS101',
      teacherId,
      downloadURL,
      'lecture_notes.pdf',
      'application/pdf'
    );
    
    console.log('Document uploaded:', docId);
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Get Documents

```javascript
import { getDocumentsByClass } from './src/services/firestoreService';

const viewDocuments = async () => {
  try {
    const docs = await getDocumentsByClass('CS101');
    docs.forEach(doc => {
      console.log('Name:', doc.name);
      console.log('Type:', doc.type);
      console.log('URL:', doc.fileUrl);
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

## ❓ Doubts Examples

### Ask Doubt (Student)

```javascript
import { askDoubt } from './src/services/firestoreService';

const askQuestion = async (studentId) => {
  try {
    const doubtId = await askDoubt(
      'CS101',
      studentId,
      'Can you explain the concept of recursion?'
    );
    console.log('Question submitted:', doubtId);
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Answer Doubt (Teacher)

```javascript
import { answerDoubt } from './src/services/firestoreService';

const answerQuestion = async (doubtId, teacherId) => {
  try {
    await answerDoubt(
      doubtId,
      teacherId,
      'Recursion is when a function calls itself. Example: factorial(n) = n * factorial(n-1)'
    );
    console.log('Answer submitted');
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Get Doubts

```javascript
import { getDoubtsByClass } from './src/services/firestoreService';

const viewDoubts = async () => {
  try {
    const doubts = await getDoubtsByClass('CS101');
    doubts.forEach(doubt => {
      console.log('Question:', doubt.question);
      console.log('Answer:', doubt.answer || 'Not answered yet');
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

## ✅ Todos Examples

### Create Todo (Teacher)

```javascript
import { createTodo } from './src/services/firestoreService';

const assignTask = async (teacherId) => {
  try {
    const todoId = await createTodo(
      'CS101',
      'Complete Chapter 5 exercises (problems 1-10)',
      teacherId
    );
    console.log('Task assigned:', todoId);
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Complete Todo (Student)

```javascript
import { completeTodo } from './src/services/firestoreService';

const markComplete = async (todoId, studentId) => {
  try {
    await completeTodo(todoId, studentId);
    console.log('Task marked as complete');
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Get Todos

```javascript
import { getTodosByClass } from './src/services/firestoreService';

const viewTodos = async () => {
  try {
    const todos = await getTodosByClass('CS101');
    todos.forEach(todo => {
      console.log('Task:', todo.task);
      console.log('Completed by:', todo.completedBy.length, 'students');
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

## 🎣 Using Custom Hooks

### useAuth Hook

```javascript
import { useAuth } from './src/hooks/useAuth';

const MyComponent = () => {
  const { user, userData, loading, isStudent, isTeacher } = useAuth();

  if (loading) {
    return <ActivityIndicator />;
  }

  return (
    <View>
      <Text>Welcome, {userData?.name}!</Text>
      <Text>Email: {user?.email}</Text>
      <Text>Role: {userData?.role}</Text>
      <Text>Class: {userData?.classId}</Text>
      
      {isStudent && <Text>You are a student</Text>}
      {isTeacher && <Text>You are a teacher</Text>}
    </View>
  );
};
```

### useFirestoreQuery Hook

```javascript
import { useFirestoreQuery } from './src/hooks/useFirestoreQuery';
import { where, orderBy } from 'firebase/firestore';

const EventsList = ({ classId }) => {
  const { data: events, loading, error } = useFirestoreQuery(
    'events',
    [
      where('classId', '==', classId),
      orderBy('createdAt', 'desc')
    ]
  );

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>Error: {error}</Text>;

  return (
    <FlatList
      data={events}
      renderItem={({ item }) => (
        <EventCard event={item} />
      )}
      keyExtractor={item => item.id}
    />
  );
};
```

## 🎨 Using Components

### EventCard Component

```javascript
import EventCard from './src/components/EventCard';

const MyScreen = () => {
  const event = {
    id: '1',
    title: 'Mid-term Exam',
    description: 'Mathematics exam covering chapters 1-5',
    date: '2024-12-15'
  };

  const handleDelete = (eventId) => {
    console.log('Delete event:', eventId);
  };

  return (
    <EventCard 
      event={event} 
      onDelete={handleDelete}
      showDelete={true}
    />
  );
};
```

### TodoItem Component

```javascript
import TodoItem from './src/components/TodoItem';

const TodoList = ({ todos, userId }) => {
  const handleToggle = (todoId) => {
    console.log('Toggle todo:', todoId);
  };

  return (
    <View>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          userId={userId}
          onToggle={handleToggle}
        />
      ))}
    </View>
  );
};
```

### AttendanceTile Component

```javascript
import AttendanceTile from './src/components/AttendanceTile';

const Dashboard = ({ attendancePercentage }) => {
  return (
    <View>
      <AttendanceTile percentage={attendancePercentage} />
    </View>
  );
};
```

## 🔄 Real-time Updates Example

```javascript
import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db } from './src/services/firebaseConfig';

const RealTimeEvents = ({ classId }) => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, 'events'),
      where('classId', '==', classId)
    );

    // Subscribe to real-time updates
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const eventsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEvents(eventsData);
    });

    // Cleanup subscription
    return () => unsubscribe();
  }, [classId]);

  return (
    <FlatList
      data={events}
      renderItem={({ item }) => <EventCard event={item} />}
      keyExtractor={item => item.id}
    />
  );
};
```

## 🧪 Testing Examples

### Test Authentication

```javascript
// Test file: __tests__/auth.test.js
import { signUp, signIn, getUserRole } from '../src/services/authService';

describe('Authentication', () => {
  test('should sign up a new user', async () => {
    const user = await signUp(
      'test@test.com',
      'password123',
      'Test User',
      'student',
      'TEST101'
    );
    expect(user).toBeDefined();
    expect(user.email).toBe('test@test.com');
  });

  test('should sign in existing user', async () => {
    const user = await signIn('test@test.com', 'password123');
    expect(user).toBeDefined();
  });
});
```

## 📱 Navigation Examples

### Navigate Between Screens

```javascript
// In any screen component
const MyScreen = ({ navigation }) => {
  const goToAttendance = () => {
    navigation.navigate('Attendance');
  };

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <View>
      <Button onPress={goToAttendance}>View Attendance</Button>
      <Button onPress={goBack}>Go Back</Button>
    </View>
  );
};
```

### Pass Parameters

```javascript
// Navigate with params
navigation.navigate('EventDetails', { eventId: '123' });

// Receive params
const EventDetails = ({ route }) => {
  const { eventId } = route.params;
  return <Text>Event ID: {eventId}</Text>;
};
```

---

**Need more examples?** Check the source code in `src/screens/` for complete implementations.

