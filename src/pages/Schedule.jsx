import {Scheduler} from "@aldabil/react-scheduler";
import {EVENTS} from "../features/calendar/events";

function Schedule() {
  return (
    <Scheduler
      events={EVENTS}
      // week={{
      //   weekDays: [0, 1, 2, 3, 4, 5, 6],
      //   weekStartOn: 6,
      //   startHour: 0,
      //   endHour: 24,
      //   step: 30
      // }}
    />
  );
}

export default Schedule;
