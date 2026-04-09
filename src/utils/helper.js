export const students = [
  {
    id: 1,
    name: "Rohan Duhan",
    class: "2nd",
    phone: "+91 8986527831",
    image: "/assets/images/rohan.png",
  },
  {
    id: 2,
    name: "Mohan Duhan",
    class: "3rd",
    phone: "+91 8986527831",
    image: "/assets/images/mohan.png",
  },
  {
    id: 3,
    name: "Sohan Duhan",
    class: "6th",
    phone: "+91 8986527831",
    image: "/assets/images/sohan.png",
  },
];

export const menuItems = [
  {
    icon: "dashboard",
    text: "Dashboard",
    textColor: "text-[#313131]",
    bg: "",
    extraClass: "",
    href: "/dashboard/dashboard"
  },
  {
    icon: "performance",
    text: "Academic Performance",
    textColor: "text-[#313131]",
    bg: "",
    extraClass: "",
    href: "/dashboard/performance"
  },
  {
    icon: "fee",
    text: "Fee status",
    textColor: "text-[#313131]",
    bg: "",
    extraClass: "",
    href: "/dashboard/fee"
  },
  {
    icon: "settings",
    text: "Settings",
    textColor: "text-[#313131]",
    bg: "",
    extraClass: "mt-9",
    href: "/dashboard/settings"
  },
  {
    icon: "logOut",
    text: "Log Out",
    textColor: "text-[#F31D00]",
    bg: "",
    extraClass: "",
    href: "/"
  },
];

export const studentDetails = [
  {
    id: 1,

    stats: [
      { title: "Total Marks", value: "485/500", icon: "marks" },
      { title: "Attendance", value: "220/320", icon: "attendance" },
      { title: "Grade", value: "A+", icon: "grade" },
      { title: "Percentage", value: "91%", icon: "percentage" },
    ],

    profile: {
      name: "Rohan Duhan",
      class: "Class 2nd",
      image: "/assets/images/rohan.png",

      details: [
        { label: "Father Name:", value: "Rajpal Singh", icon: "student" },
        { label: "Mother Name:", value: "Sujata Kumari", icon: "woman" },
        { label: "Date of Birth:", value: "06/07/2009", icon: "calendar" },
        { label: "Phone No:", value: "+91 896527631", icon: "phone" },
        { label: "Email:", value: "rohanduhan@gmail.com", icon: "mail" },
        { label: "Address:", value: "Hisar, Haryana", icon: "location" },
      ],

      subjects: ["Math", "Computer", "English", "Science", "Hindi", "S.S.T", "Art"],
    },

    exam: {
      title: "1st term Exam Score",
      buttonText: "1st Term Exam Result",

      results: [
        { subject: "Maths", total: 100, marks: 92, status: "Pass", grade: "A+" },
        { subject: "Hindi", total: 100, marks: 87, status: "Pass", grade: "B+" },
        { subject: "English", total: 100, marks: 90, status: "Pass", grade: "A+" },
        { subject: "Computer", total: 100, marks: 95, status: "Pass", grade: "A+" },
        {subject: "Hindi Grammar", total: 100, marks: 60, status: "Pass", grade: "B"},
        {subject: "English Grammar", total: 100, marks: 70, status: "Pass", grade:"B+"},
      ],
    },
  },

  {
    id: 2,

    stats: [
      { title: "Total Marks", value: "430/500", icon: "marks" },
      { title: "Attendance", value: "200/320", icon: "attendance" },
      { title: "Grade", value: "A", icon: "grade" },
      { title: "Percentage", value: "86%", icon: "percentage" },
    ],

    profile: {
      name: "Mohan Duhan",
      class: "Class 3rd",
      image: "/assets/images/mohan.png",

      details: [
        { label: "Father Name:", value: "Rakesh Verma", icon: "student" },
        { label: "Mother Name:", value: "Neha Verma", icon: "woman" },
        { label: "Date of Birth:", value: "12/03/2008", icon: "calendar" },
        { label: "Phone No:", value: "+91 9876543210", icon: "phone" },
        { label: "Email:", value: "amanverma@gmail.com", icon: "mail" },
        { label: "Address:", value: "Gurgaon, Haryana", icon: "location" },
      ],

      subjects: ["Math", "Science", "English", "Hindi", "Computer"],
    },

    exam: {
      title: "1st term Exam Score",
      buttonText: "1st Term Exam Result",

      results: [
        { subject: "Maths", total: 100, marks: 85, status: "Pass", grade: "A" },
        { subject: "Hindi", total: 100, marks: 80, status: "Pass", grade: "A" },
        { subject: "Science", total: 100, marks: 88, status: "Pass", grade: "A+" },
        { subject: "English", total: 100, marks: 82, status: "Pass", grade: "A" },
        {subject: "Hindi Grammar", total: 100, marks: 60, status: "Pass", grade: "B"},
        {subject: "English Grammar", total: 100, marks: 70, status: "Pass", grade:"B+"},
      ],
    },
  },

  {
    id: 3,

    stats: [
      { title: "Total Marks", value: "390/500", icon: "marks" },
      { title: "Attendance", value: "250/320", icon: "attendance" },
      { title: "Grade", value: "B+", icon: "grade" },
      { title: "Percentage", value: "78%", icon: "percentage" },
    ],

    profile: {
      name: "Sohan Duhan",
      class: "Class 6th",
      image: "/assets/images/sohan.png",

      details: [
        { label: "Father Name:", value: "Mahesh Sharma", icon: "student" },
        { label: "Mother Name:", value: "Sunita Sharma", icon: "woman" },
        { label: "Date of Birth:", value: "25/09/2009", icon: "calendar" },
        { label: "Phone No:", value: "+91 9123456780", icon: "phone" },
        { label: "Email:", value: "priyasharma@gmail.com", icon: "mail" },
        { label: "Address:", value: "Jaipur, Rajasthan", icon: "location" },
      ],

      subjects: ["Math", "English", "Hindi", "Art", "S.S.T"],
    },

    exam: {
      title: "1st term Exam Score",
      buttonText: "1st Term Exam Result",

      results: [
        { subject: "Maths", total: 100, marks: 75, status: "Pass", grade: "B+" },
        { subject: "Hindi", total: 100, marks: 78, status: "Pass", grade: "B+" },
        { subject: "English", total: 100, marks: 80, status: "Pass", grade: "A" },
        { subject: "S.S.T", total: 100, marks: 72, status: "Pass", grade: "B" },
        {subject: "Hindi Grammar", total: 100, marks: 60, status: "Pass", grade: "B"},
        {subject: "English Grammar", total: 100, marks: 70, status: "Pass", grade:"B+"},
      ],
    },
  },
];

