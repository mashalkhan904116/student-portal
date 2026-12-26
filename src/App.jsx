import { useState, useEffect } from 'react';
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import './App.css';
import { useStudents } from './StudentContext';

const courseData = [
  {
    name: 'Computer Science',
    code: 'CS-101',
    students: 120,
    icon: '💻',
    color: 'purple',
  },
  {
    name: 'Software Engineering',
    code: 'SE-202',
    students: 85,
    icon: '⚙️',
    color: 'blue',
  },
  {
    name: 'Information Technology',
    code: 'IT-303',
    students: 64,
    icon: '🌐',
    color: 'orange',
  },
  {
    name: 'Business Administration',
    code: 'BA-404',
    students: 92,
    icon: '📊',
    color: 'green',
  },
];

function App() {
  const { students, setStudents } = useStudents();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [notification, setNotification] = useState('');
  const [apiUsers, setApiUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    course: 'Computer Science',
    year: '1st Year',
  });

  // Fetch data from a public API
  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        setApiError('');

        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );

        if (!response.ok) {
          throw new Error('Unable to load API data.');
        }

        const data = await response.json();
        setApiUsers(data);
      } catch (error) {
        setApiError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  const activeCount = students.filter(
    (student) => student.status === 'Active'
  ).length;

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === 'All' || student.course === filter;

    return matchesSearch && matchesFilter;
  });

  // JavaScript find() example
  const firstActiveStudent = students.find(
    (student) => student.status === 'Active'
  );

  function notify(message) {
    setNotification(message);
    setTimeout(() => setNotification(''), 2500);
  }

  function handleAddStudent(event) {
    event.preventDefault();

    const newStudent = {
      ...form,
      id: Date.now(),
      status: 'Active',
      color: ['violet', 'blue', 'pink', 'orange', 'green'][students.length % 5],
    };

    setStudents((previousStudents) => [...previousStudents, newStudent]);

    setForm({
      name: '',
      email: '',
      course: 'Computer Science',
      year: '1st Year',
    });

    setShowModal(false);
    notify('Student added successfully!');
  }

  function deleteStudent(id) {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== id)
    );
    notify('Student record deleted.');
  }

  const navItems = [
    { name: 'Dashboard', path: '/', icon: '▦' },
    { name: 'Students', path: '/students', icon: '♙' },
    { name: 'Courses', path: '/courses', icon: '▤' },
    { name: 'Registrations', path: '/registrations', icon: '☷' },
    { name: 'API Users', path: '/api-users', icon: '🌐' },
  ];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">E</div>
          <div>
            <h2>
              Edu<span>Space</span>
            </h2>
            <small>UNIVERSITY PORTAL</small>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'selected' : ''}`
              }
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
              {item.name === 'Students' && (
                <span className="nav-count">{students.length}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-label second-label">PREFERENCES</div>

        <button
          className="nav-link"
          onClick={() => notify('Settings coming soon!')}
        >
          <span className="nav-icon">⚙</span>
          Settings
        </button>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <h3>Need assistance?</h3>
            <p>Our support team is here to help you.</p>
            <button onClick={() => notify('Support feature coming soon!')}>
              Get Support →
            </button>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div className="admin-details">
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>
            <span className="profile-menu">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="top-header">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <strong>
              {navItems.find((item) => item.path === window.location.pathname)
                ?.name || 'Dashboard'}
            </strong>
          </div>

          <div className="header-right">
            <div className="header-date">Academic Year 2026–27</div>
            <button
              className="notification-btn"
              onClick={() => notify("You're all caught up!")}
            >
              ♧<span></span>
            </button>
            <div className="header-user">
              <div className="header-avatar">A</div>
              <div>
                <strong>Admin User</strong>
                <small>Administrator</small>
              </div>
            </div>
          </div>
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <DashboardPage
                students={students}
                activeCount={activeCount}
                firstActiveStudent={firstActiveStudent}
                onAdd={() => setShowModal(true)}
                onDelete={deleteStudent}
                onViewAll={() => navigate('/students')}
              />
            }
          />

          <Route
            path="/students"
            element={
              <StudentsPage
                students={filteredStudents}
                search={search}
                setSearch={setSearch}
                filter={filter}
                setFilter={setFilter}
                onAdd={() => setShowModal(true)}
                onDelete={deleteStudent}
              />
            }
          />

          <Route
            path="/courses"
            element={
              <CoursesPage
                onViewStudents={(course) => {
                  setFilter(course);
                  navigate('/students');
                }}
              />
            }
          />

          <Route
            path="/registrations"
            element={
              <section className="page-section">
                <div className="page-title">
                  <div>
                    <div className="welcome-tag">ENROLLMENT</div>
                    <h1>Registrations</h1>
                    <p>Review current student registration records.</p>
                  </div>
                </div>
                <div className="panel students-panel">
                  <StudentTable students={students} onDelete={deleteStudent} />
                </div>
              </section>
            }
          />

          <Route
            path="/api-users"
            element={
              <ApiUsersPage
                users={apiUsers}
                loading={loading}
                error={apiError}
              />
            }
          />

          <Route
            path="*"
            element={
              <section className="page-section">
                <h1>Page not found</h1>
                <button
                  className="primary-button"
                  onClick={() => navigate('/')}
                >
                  Back to Dashboard
                </button>
              </section>
            }
          />
        </Routes>

        <footer className="main-footer">
          <span>© 2026 EduSpace University Portal</span>
          <span>Made for better campus management ✦</span>
        </footer>
      </main>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <span className="welcome-tag">NEW RECORD</span>
                <h2>Add New Student</h2>
                <p>Enter student information below.</p>
              </div>
              <button
                className="close-modal"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddStudent}>
              <label>Full Name</label>
              <input
                placeholder="Enter full name"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                placeholder="student@example.com"
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
                required
              />

              <label>Choose Course</label>
              <select
                value={form.course}
                onChange={(event) =>
                  setForm({ ...form, course: event.target.value })
                }
              >
                {courseData.map((course) => (
                  <option key={course.code} value={course.name}>
                    {course.name}
                  </option>
                ))}
              </select>

              <label>Academic Year</label>
              <select
                value={form.year}
                onChange={(event) =>
                  setForm({ ...form, year: event.target.value })
                }
              >
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>

              <button className="primary-button modal-submit" type="submit">
                Save Student Record →
              </button>
            </form>
          </div>
        </div>
      )}

      {notification && <div className="toast">✓ &nbsp; {notification}</div>}
    </div>
  );
}

function DashboardPage({
  students,
  activeCount,
  firstActiveStudent,
  onAdd,
  onDelete,
  onViewAll,
}) {
  return (
    <>
      <section className="welcome-section">
        <div>
          <div className="welcome-tag">OVERVIEW</div>
          <h1>
            Welcome back, Admin! <span>✦</span>
          </h1>
          <p>Here's what's happening with your university today.</p>
        </div>
        <button className="primary-button" onClick={onAdd}>
          <span>＋</span> Add New Student
        </button>
      </section>

      <section className="stats-grid">
        <StatCard
          icon="♙"
          color="purple-icon"
          title="Total Students"
          value={students.length}
          note="Across all departments"
        />
        <StatCard
          icon="▤"
          color="blue-icon"
          title="Available Courses"
          value={courseData.length}
          note="Academic programs"
        />
        <StatCard
          icon="✓"
          color="green-icon"
          title="Active Students"
          value={activeCount}
          note="Currently enrolled"
        />
        <StatCard
          icon="◷"
          color="orange-icon"
          title="Pending Requests"
          value="18"
          note="Awaiting approval"
        />
      </section>

      <section className="middle-grid">
        <div className="panel enrollment-panel">
          <div className="panel-heading">
            <div>
              <h3>Enrollment Overview</h3>
              <p>Student enrollment performance</p>
            </div>
            <select className="small-select">
              <option>This Year</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="chart-summary">
            <h2>
              {students.length} <span>Current records</span>
            </h2>
            <small>Total student records in portal</small>
          </div>
          <div className="chart">
            {[42, 62, 48, 78, 58, 90, 70, 100, 76, 88, 66, 96].map(
              (height, index) => (
                <div className="chart-column" key={index}>
                  <div
                    className="chart-bar"
                    style={{ height: `${height}%` }}
                  ></div>
                  <small>
                    {
                      [
                        'Jan',
                        'Feb',
                        'Mar',
                        'Apr',
                        'May',
                        'Jun',
                        'Jul',
                        'Aug',
                        'Sep',
                        'Oct',
                        'Nov',
                        'Dec',
                      ][index]
                    }
                  </small>
                </div>
              )
            )}
          </div>
        </div>

        <div className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Overview</h3>
              <p>Current student status</p>
            </div>
            <span className="more-button">•••</span>
          </div>
          <div className="donut-area">
            <div className="donut">
              <div className="donut-inner">
                <strong>
                  {students.length
                    ? Math.round((activeCount / students.length) * 100)
                    : 0}
                  %
                </strong>
                <small>Active</small>
              </div>
            </div>
          </div>
          <div className="legend">
            <div>
              <span className="legend-dot purple-dot"></span> Active students{' '}
              <strong>{activeCount}</strong>
            </div>
            <div>
              <span className="legend-dot grey-dot"></span> Inactive students{' '}
              <strong>{students.length - activeCount}</strong>
            </div>
          </div>
          {firstActiveStudent && (
            <p className="result-count">
              First active student: {firstActiveStudent.name}
            </p>
          )}
        </div>
      </section>

      <section className="panel students-panel">
        <div className="panel-heading student-heading">
          <div>
            <h3>Recent Students</h3>
            <p>Manage and monitor student records</p>
          </div>
          <button className="text-button" onClick={onViewAll}>
            View all students →
          </button>
        </div>
        <StudentTable students={students.slice(0, 4)} onDelete={onDelete} />
      </section>
    </>
  );
}

function StatCard({ icon, color, title, value, note }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className={`stat-icon ${color}`}>{icon}</div>
      </div>
      <p>{title}</p>
      <h2>{value}</h2>
      <small>{note}</small>
    </div>
  );
}

function StudentsPage({
  students,
  search,
  setSearch,
  filter,
  setFilter,
  onAdd,
  onDelete,
}) {
  return (
    <section className="page-section">
      <div className="page-title">
        <div>
          <div className="welcome-tag">MANAGEMENT</div>
          <h1>All Students</h1>
          <p>View, search and manage your student records.</p>
        </div>
        <button className="primary-button" onClick={onAdd}>
          ＋ Add Student
        </button>
      </div>

      <div className="panel students-panel">
        <div className="filter-row">
          <input
            placeholder="⌕  Search students by name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Courses</option>
            {courseData.map((course) => (
              <option key={course.code} value={course.name}>
                {course.name}
              </option>
            ))}
          </select>
        </div>
        <StudentTable students={students} onDelete={onDelete} />
        <p className="result-count">
          Showing {students.length} student records
        </p>
      </div>
    </section>
  );
}

function CoursesPage({ onViewStudents }) {
  return (
    <section className="page-section">
      <div className="page-title">
        <div>
          <div className="welcome-tag">ACADEMICS</div>
          <h1>Academic Courses</h1>
          <p>Explore available university programs.</p>
        </div>
      </div>

      <div className="course-grid">
        {courseData.map((course) => (
          <div className="course-card" key={course.code}>
            <div className={`course-icon ${course.color}`}>{course.icon}</div>
            <span className="course-code">{course.code}</span>
            <h3>{course.name}</h3>
            <p>{course.students} enrolled students</p>
            <div className="course-progress">
              <span style={{ width: `${course.students / 1.2}%` }}></span>
            </div>
            <button onClick={() => onViewStudents(course.name)}>
              View Students →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function ApiUsersPage({ users, loading, error }) {
  return (
    <section className="page-section">
      <div className="page-title">
        <div>
          <div className="welcome-tag">EXTERNAL DATA</div>
          <h1>API Users</h1>
          <p>Sample user records fetched from a public API.</p>
        </div>
      </div>

      <div className="panel students-panel">
        {loading && <p className="result-count">Loading API users...</p>}
        {error && <p className="result-count">Error: {error}</p>}
        {!loading && !error && (
          <>
            <p className="result-count">
              Successfully loaded {users.length} sample users from
              JSONPlaceholder API.
            </p>
            <div className="table-scroll">
              <table className="professional-table">
                <thead>
                  <tr>
                    <th>NAME</th>
                    <th>EMAIL</th>
                    <th>PHONE</th>
                    <th>COMPANY</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(({ id, name, email, phone, company }) => (
                    <tr key={id}>
                      <td>
                        <strong>{name}</strong>
                      </td>
                      <td>{email}</td>
                      <td>{phone}</td>
                      <td>{company.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function StudentTable({ students, onDelete }) {
  return (
    <div className="table-scroll">
      <table className="professional-table">
        <thead>
          <tr>
            <th>STUDENT</th>
            <th>COURSE</th>
            <th>YEAR</th>
            <th>STATUS</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className="student-cell">
                  <div className={`student-avatar ${student.color}`}>
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <strong>{student.name}</strong>
                    <small>{student.email}</small>
                  </div>
                </div>
              </td>
              <td>{student.course}</td>
              <td>{student.year}</td>
              <td>
                <span className={`status-pill ${student.status.toLowerCase()}`}>
                  <span></span>
                  {student.status}
                </span>
              </td>
              <td>
                <button
                  className="delete-action"
                  onClick={() => onDelete(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="5" className="empty-state">
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
