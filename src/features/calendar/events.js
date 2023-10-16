export const EVENTS = [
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
    title: "Data Mining",
    start: new Date(new Date(new Date().setHours(13)).setMinutes(15)),
    end: new Date(new Date(new Date().setHours(14)).setMinutes(30)),
    admin_id: 2,
    editable: false,
    deletable: false,
    color: "#50b500",
  },
  {
    event_id: 3,
    title: "Software Engineering - I",
    start: new Date(new Date(new Date().setHours(18)).setMinutes(30)),
    end: new Date(new Date(new Date().setHours(19)).setMinutes(45)),
    admin_id: 1,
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
    title: "Data Mining",
    start: new Date(
      new Date(new Date(new Date().setHours(13)).setMinutes(15)).setDate(
        new Date().getDate() + 2
      )
    ),
    end: new Date(
      new Date(new Date(new Date().setHours(14)).setMinutes(30)).setDate(
        new Date().getDate() + 2
      )
    ),
    admin_id: 2,
    color: "#50b500",

    editable: false,
    deletable: false,
  },
  {
    event_id: 6,
    title: "Software Engineering - I",
    start: new Date(
      new Date(new Date(new Date().setHours(18)).setMinutes(30)).setDate(
        new Date().getDate() + 2
      )
    ),
    end: new Date(
      new Date(new Date(new Date().setHours(19)).setMinutes(45)).setDate(
        new Date().getDate() + 2
      )
    ),
    admin_id: 2,
    editable: false,
    deletable: false,
  },
];
