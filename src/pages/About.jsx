import StudentCard from "../components/StudentCard";

function About() {

    return (
        <>
            <h1>Students List</h1>

            <StudentCard
                name="Rahul"
                age="20"
                subject="History"
            />

            <StudentCard
                name="Amit"
                age="22"
                subject="React"
            />

            <StudentCard
                name="Riya"
                age="19"
                subject="Laravel"
            />
        </>
    );
}

export default About;