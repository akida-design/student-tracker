function Lessons({lessons}) {
    return (
        <>
            <ul>
                <li>Lesson Name: {lessons.name}</li>
                <li>Lesson Status: {lessons.status}</li>
            </ul>
        </>
    )
}

export default Lessons;