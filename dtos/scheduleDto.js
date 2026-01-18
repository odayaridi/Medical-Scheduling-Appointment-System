function properScheduleDto(schedule){
    return {
        weekday: schedule.schedule?.weekday?.weekdayName,
        startTime: schedule.schedule?.startTime,
        endTime: schedule.schedule?.endTime
    }
}

module.exports = properScheduleDto;