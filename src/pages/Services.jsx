function Services() {
    function hello() {
        alert("Hello React");
    }

    return (
        <>
            <button onClick={hello}>
                Click Me
            </button>
        </>
    );


}
export default Services