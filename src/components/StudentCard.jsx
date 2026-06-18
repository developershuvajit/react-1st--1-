function StudentCard(props) {

    return (
        <>
            <h2>Student Name: {props.name}</h2>

            <h3>Age: {props.age}</h3>

            <h4>Subject: {props.subject}</h4>

            <hr />
        </>
    );
}

export default StudentCard;