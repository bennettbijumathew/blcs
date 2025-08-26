import dayjs from "dayjs";

export interface Attendee {
  firstName: string;
  lastName: string;
  role: "Teacher" | "Caregiver" | "Staff - Other";
}

export interface Event {
  id: string;
  date: dayjs.Dayjs;
  name: string;
  location: string;
  desc: string;
  attendees: Attendee[];
}

export const events: Event[] = [
  {
    id: "LSN1",
    date: dayjs().add(4, "days").hour(7).minute(0),
    name: "Orientation Day",
    location: "Jackson River",
    desc: "Lorem ipsum dolor sit amet.",
    attendees: [
      { firstName: "John", lastName: "Appleseed", role: "Teacher" },
      { firstName: "Luke", lastName: "Skywalker", role: "Caregiver" },
    ],
  },
  {
    id: "LSN2",
    date: dayjs().subtract(9, "days").hour(8).minute(30),
    name: "Hackathon",
    location: "Lorey Street",
    desc: "Lorem ipsum dolor sit amet.",
    attendees: [
      { firstName: "Leia", lastName: "Organa", role: "Staff - Other" },
      { firstName: "Bruce", lastName: "Wayne", role: "Teacher" },
    ],
  },
  {
    id: "LSN3",
    date: dayjs().subtract(8, "days").hour(9).minute(10),
    name: "Career Fair",
    location: "Barmuda Street",
    desc: "Lorem ipsum dolor sit amet.",
    attendees: [
      { firstName: "Clark", lastName: "Kent", role: "Staff - Other" },
      { firstName: "Diana", lastName: "Prince", role: "Caregiver" },
    ],
  },
  {
    id: "LSN4",
    date: dayjs().add(7, "days").hour(10).minute(30),
    name: "Guest Lecture: AI in Industry",
    location: "Hawthorn",
    desc: "Lorem ipsum dolor sit amet.",
    attendees: [
      { firstName: "Peter", lastName: "Parker", role: "Teacher" },
      { firstName: "Tony", lastName: "Stark", role: "Staff - Other" },
    ],
  },
  {
    id: "LSN5",
    date: dayjs().add(6, "days").hour(11).minute(45),
    name: "Team Building Workshop",
    location: "Mornington Avenue",
    desc: "Lorem ipsum dolor sit amet.",
    attendees: [
      { firstName: "Natasha", lastName: "Romanoff", role: "Caregiver" },
      { firstName: "Steve", lastName: "Rogers", role: "Teacher" },
    ],
  },
  {
    id: "LSN6",
    date: dayjs().subtract(5, "days").hour(12).minute(0),
    name: "Semester Break Trip",
    location: "Bronwood Building",
    desc: "Lorem ipsum dolor sit amet.",
    attendees: [
      { firstName: "Barry", lastName: "Allen", role: "Teacher" },
      { firstName: "Arthur", lastName: "Curry", role: "Caregiver" },
    ],
  },
  {
    id: "LSN7",
    date: dayjs().add(4, "days").hour(13).minute(50),
    name: "Guest Lecture",
    location: "Buenos Aires",
    desc: "Lorem ipsum dolor sit amet.",
    attendees: [
      { firstName: "Hal", lastName: "Jordan", role: "Staff - Other" },
      { firstName: "Victor", lastName: "Stone", role: "Teacher" },
    ],
  },
  {
    id: "LSN8",
    date: dayjs().subtract(3, "days").hour(14).minute(50),
    name: "Tech Expo",
    location: "Strasburg",
    desc: "Lorem ipsum dolor sit amet.",
    attendees: [
      { firstName: "Shuri", lastName: "Okoye", role: "Caregiver" },
      {
        firstName: "T'Challa",
        lastName: "Black Panther",
        role: "Staff - Other",
      },
    ],
  },
  {
    id: "LSN9",
    date: dayjs().subtract(2, "days").hour(8).minute(30),
    name: "Exam Prep Seminar",
    location: "Christchurch",
    desc: "Lorem ipsum dolor sit amet.",
    attendees: [
      { firstName: "Wanda", lastName: "Maximoff", role: "Teacher" },
      { firstName: "Stephen", lastName: "Strange", role: "Staff - Other" },
    ],
  },
  {
    id: "LSN10",
    date: dayjs().subtract(1, "day").hour(9).minute(45),
    name: "Final Day of School",
    location: "Fort Wood",
    desc: "Lorem ipsum dolor sit amet.",
    attendees: [
      { firstName: "Sam", lastName: "Wilson", role: "Caregiver" },
      { firstName: "Bucky", lastName: "Barnes", role: "Teacher" },
    ],
  },
];
