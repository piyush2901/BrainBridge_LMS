import {format, parseISO} from "date-fns";

function dateFormat(inputDate) {
  try {
    const parsedDate = parseISO(inputDate);
    return format(parsedDate, "MMM dd, yyyy, h:mm aa");
  } catch (error) {
    console.error("Date formatting error:", error);
    return "Invalid Date"; // or any other fallback value
  }
}

export default dateFormat;
