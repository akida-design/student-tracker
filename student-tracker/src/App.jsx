import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ModuleCard from './components/ModuleCard.jsx'
import Lessons from './components/Lesson.jsx'

function App() {
  const syllabus = [
    {
      week: "Week 1 Day 1",
      topic: "React Fundamentals",
      lessons:["Intro", "What is React", "Examples"],
    },
  ];

  const lessons = {
    name: "Intro",
    status: "Complete / Not complete",
  };

  const telephone = ["Wesley", ""]
  const array = [];

  const student = {
    name: "Beatrice",
    course: "Software engineering",
    class: "Part-time",
    phone: "+25471123213"
  }

  student.phone

  return (
    <>
      <ModuleCard syllabus={syllabus}/>
      <Lessons lessons={lessons} />
    </>
  )
}

export default App
