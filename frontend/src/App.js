import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/app";
import { ROUTES } from "./routes";

import StudentList from "./components/StudentList";
import StudentCreate from "./components/StudentCreate";
import StudentEdit from "./components/StudentEdit";
import LecturersList from "./components/Lecturer/LecturerList";
import LecturersCreate from "./components/Lecturer/LecturerCreate";
import LecturersEdit from "./components/Lecturer/LecturerEdit";
import Chatbot from "./components/Chatbot";
import VoiceChat from "./components/Voice";
import FileSummary from "./components/FailSummary";
import ImageGenerator from "./components/ImageGenerator"; 

function App() {
  return (
    <Router>
      <Layout>
          
        <Routes>
          <Route path={ROUTES.CHATBOT.INDEX} element={<Chatbot />} />
          <Route path={ROUTES.STUDENTS.INDEX} element={<StudentList />} />
          <Route path={ROUTES.STUDENTS.CREATE} element={<StudentCreate />} />
          <Route path={ROUTES.STUDENTS.EDIT()} element={<StudentEdit />} />

          <Route path={ROUTES.LECTURERS.INDEX} element={<LecturersList />} />
          <Route path={ROUTES.LECTURERS.CREATE} element={<LecturersCreate />} />
          <Route path={ROUTES.LECTURERS.EDIT()} element={<LecturersEdit />} />

          <Route path={ROUTES.VOICE.INDEX} element={<VoiceChat />} />
          <Route path={ROUTES.FILES.INDEX} element={<FileSummary />} />
          <Route path={ROUTES.AI.INDEX} element={<ImageGenerator />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
