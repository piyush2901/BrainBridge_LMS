export const EVENTS_INSTRUCTOR = [
  {
    event_id: 1,
    title: "Applied Algorithm",
    start: new Date(new Date(new Date().setHours(9)).setMinutes(45)),
    end: new Date(new Date(new Date().setHours(11)).setMinutes(0)),

    admin_id: [1, 2, 3, 4],
    editable: false,
    deletable: false,
    color: "gray",
  },
  {
    event_id: 2,
    title: "Data Structures",
    start: new Date(
      new Date(new Date(new Date().setHours(9)).setMinutes(45)).setDate(
        new Date().getDate() + 1
      )
    ),
    end: new Date(
      new Date(new Date(new Date().setHours(11)).setMinutes(0)).setDate(
        new Date().getDate() + 1
      )
    ),
    admin_id: 2,
    editable: false,
    deletable: false,
    color: "#50b500",
  },
  {
    event_id: 3,
    title: "Applied Algorithm",
    start: new Date(
      new Date(new Date(new Date().setHours(16)).setMinutes(45)).setDate(
        new Date().getDate() + 1
      )
    ),
    end: new Date(
      new Date(new Date(new Date().setHours(18)).setMinutes(0)).setDate(
        new Date().getDate() + 1
      )
    ),
    admin_id: 1,
    color: "gray",
    editable: false,
    deletable: false,
  },
  {
    event_id: 4,
    title: "Applied Algorithm",
    start: new Date(
      new Date(new Date(new Date().setHours(9)).setMinutes(45)).setDate(
        new Date().getDate() + 2
      )
    ),
    end: new Date(
      new Date(new Date(new Date().setHours(11)).setMinutes(0)).setDate(
        new Date().getDate() + 2
      )
    ),
    admin_id: 2,
    editable: false,
    deletable: false,
    color: "gray",
  },
  {
    event_id: 5,
    title: "Data Structures",
    start: new Date(
      new Date(new Date(new Date().setHours(9)).setMinutes(45)).setDate(
        new Date().getDate() + 3
      )
    ),
    end: new Date(
      new Date(new Date(new Date().setHours(11)).setMinutes(0)).setDate(
        new Date().getDate() + 3
      )
    ),
    admin_id: 2,
    color: "#50b500",

    editable: false,
    deletable: false,
  },
  {
    event_id: 6,
    title: "Applied Algorithm",
    start: new Date(
      new Date(new Date(new Date().setHours(16)).setMinutes(45)).setDate(
        new Date().getDate() + 3
      )
    ),
    end: new Date(
      new Date(new Date(new Date().setHours(18)).setMinutes(0)).setDate(
        new Date().getDate() + 3
      )
    ),
    admin_id: 2,
    color: "gray",
    editable: false,
    deletable: false,
  },
];
