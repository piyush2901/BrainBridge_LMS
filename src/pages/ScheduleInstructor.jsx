import {Scheduler} from "@aldabil/react-scheduler";
import {EVENTS_INSTRUCTOR} from "../features/calendar/eventsInstructor";

function ScheduleInstructor() {
  return (
    <Scheduler
      events={EVENTS_INSTRUCTOR}
      week={{
        weekDays: [0, 1, 2, 3, 4, 5, 6],
        weekStartOn: 6,
        startHour: 0,
        endHour: 24,
        step: 120,
      }}
    />
  );
}

export default ScheduleInstructor;
