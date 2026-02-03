function ModuleCard({syllabus}) {
    return (
        <>
            <h1>Student Data</h1>
            <ul>
                <li>Week Name: {syllabus[0].week}</li>
                <li>Topic Title: {syllabus[0].topic}</li>
                <li>Number of Lessons: {syllabus[0].lessons[1]}</li>
            </ul>
        </>
)
}

export default ModuleCard;