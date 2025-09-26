function time_blocking(deadlineSelector){
    const deadLine = deadlineSelector

    function getTimeRemaining(endtime) {
        let days, hours, minutes, seconds;
        const time = Date.parse(endtime) - Date.parse(new Date())
        if (time <= 0) {
            days = 0
            hours = 0
            minutes = 0
            seconds = 0
        } else {
            days = Math.floor(time / (1000 * 60 * 60 * 24)),
                hours = Math.floor((time / (1000 * 60 * 60)) % 24),
                minutes = Math.floor((time / 1000 / 60) % 60)
            seconds = Math.floor((time / 1000) % 60)
        }
        return {
            totalTime: time,
            days,
            hours,
            minutes,
            seconds
        }
    }
    function formatNumber(num) {
        if (num >= 0 && num < 10) {
            return `0${num}`
        } else {
            return num
        }
    }

    function setLock(selector, endTime) {
        const timer = document.querySelector(selector),
            days = timer.querySelector("#days"),
            hours = timer.querySelector("#hours"),
            minutes = timer.querySelector("#minutes"),
            seconds = timer.querySelector("#seconds"),
            timeInterval = setInterval(updateClock, 1000)

        updateClock()

        function updateClock() {
            const t = getTimeRemaining(endTime)

            days.textContent = formatNumber(t.days),
                hours.textContent = formatNumber(t.hours),
                minutes.textContent = formatNumber(t.minutes),
                seconds.textContent = formatNumber(t.seconds)

            if (t.totalTime <= 0) {
                clearInterval(timeInterval)
            }
        }
    }
    setLock(".timer", deadLine)
}

export default time_blocking