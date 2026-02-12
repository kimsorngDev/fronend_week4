function Time() {
    let time = new Date().getHours() + ":" + new Date().getMinutes() + ":" + new Date().getSeconds()
    return(
        <h2>
            { time } { time < 12 ? "AM" : "PM" }
        </h2>
    );
}

export default Time;