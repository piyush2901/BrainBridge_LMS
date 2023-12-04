import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";
import {Toaster} from "react-hot-toast";
import Dashboard from "./pages/Dashboard";
import PasswordRecovery from "./pages/PasswordRecovery";
import UpdateCredentials from "./pages/UpdateCredentials";
import AppLayout from "./pages/AppLayout";
import Assignments from "./pages/Assignments";
import Schedule from "./pages/Schedule";
import ChatBox from "./pages/ChatBox";
import Settings from "./pages/Settings";
import Courses from "./pages/Courses";
import PageNotFound from "./pages/PageNotFound";
import InstructorAssignment from "./pages/InstructorAssignment";
import InstructorAnnouncement from "./pages/InstructorAnnouncement";
import AdminAnnouncement from "./pages/AdminAnnouncement";
import AdminAssignments from "./pages/AdminAssignments";
import ScheduleInstructor from "./pages/ScheduleInstructor";
import AdminCourses from "./pages/AdminCourses";
import Course from "./pages/Course";
import CourseLayout from "./pages/CourseLayout";
import CourseChat from "./pages/CourseChat";
import {ModalProvider} from "./contexts/ModalProvider";
import InstructorGrading from "./pages/InstructorGrading";
import Grades from "./pages/Grades";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      stale: 0,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <BrowserRouter>
        <ModalProvider>
          <Routes>
            <Route index path='/' element={<LandingPage />} />
            <Route path='login' element={<Login />} />
            <Route path='signup' element={<Signup />} />
            <Route element={<AppLayout />}>
              <Route
                index
                element={<Navigate replace to='dashboard' />}></Route>
              <Route path='dashboard' element={<Dashboard />} />
              <Route path='courses' element={<Courses />}></Route>
              <Route path='courses/:id' element={<CourseLayout />}>
                <Route index element={<Navigate replace to='home' />}></Route>
                <Route path='home' element={<Course />}></Route>
                <Route path='chats' element={<CourseChat />}></Route>

                <Route
                  path='assignments'
                  element={<InstructorAssignment />}></Route>
                <Route
                  path='announcements'
                  element={<InstructorAnnouncement />}></Route>
                <Route path='grading' element={<InstructorGrading />}></Route>
                <Route path='grades' element={<Grades />}></Route>
              </Route>
              <Route path='assignment' element={<Assignments />}></Route>
              <Route path='schedule' element={<Schedule />}></Route>
              <Route path='chatbox' element={<ChatBox />}></Route>
              <Route path='settings' element={<Settings />}></Route>
              <Route
                path='create_assignment'
                element={<InstructorAssignment />}></Route>
              <Route
                path='create_announcement'
                element={<InstructorAnnouncement />}></Route>
              <Route
                path='approve_announcements'
                element={<AdminAnnouncement />}></Route>
              <Route path='approve_courses' element={<AdminCourses />}></Route>
              <Route
                path='approve_assignments'
                element={<AdminAssignments />}></Route>

              <Route
                path='schedule_instructor'
                element={<ScheduleInstructor />}></Route>
              <Route path='*' element={<PageNotFound />}></Route>
            </Route>

            <Route path='password-recovery' element={<PasswordRecovery />} />
            <Route path='update-credentials' element={<UpdateCredentials />} />
          </Routes>
        </ModalProvider>
      </BrowserRouter>
      <Toaster
        position='top-center'
        gutter={12}
        containerStyle={{margin: "8px"}}
        toastOptions={{
          success: {
            duration: 3000,
          },
          error: {
            duration: 3000,
          },
          style: {
            fontSize: "16px",
            maxWidth: "500px",
            padding: "16px 24px",
            backgroundColor: "white",
            color: "gray",
          },
        }}
      />
    </QueryClientProvider>
  );
}

export default App;
