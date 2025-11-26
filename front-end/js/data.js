// Static demo data representing bus companies and services
const busCompanies = [
  {
    id: 1,
    name: "Faisal Movers",
    category: "Premium Operator",
    rating: 4.8,
    description:
      "One of Pakistan's leading operators, offering VIP, Business and Economy class buses with nationwide coverage.",
    logoColor: "#2563eb",
    services: [
      {
        id: "fm-vip-1",
        from: "Lahore",
        to: "Islamabad",
        departureTime: "08:30 AM",
        arrivalTime: "01:00 PM",
        date: "2025-11-30",
        price: 3200,
        busType: "VIP",
        seatsAvailable: 18
      },
      {
        id: "fm-biz-1",
        from: "Lahore",
        to: "Islamabad",
        departureTime: "10:30 AM",
        arrivalTime: "03:00 PM",
        date: "2025-11-30",
        price: 2600,
        busType: "Business",
        seatsAvailable: 26
      },
      {
        id: "fm-eco-1",
        from: "Lahore",
        to: "Multan",
        departureTime: "11:00 PM",
        arrivalTime: "04:30 AM",
        date: "2025-11-30",
        price: 1700,
        busType: "Economy",
        seatsAvailable: 40
      }
    ]
  },
  {
    id: 2,
    name: "Skyways",
    category: "Intercity Service",
    rating: 4.4,
    description:
      "Modern fleet with comfortable Business and Economy buses on major intercity routes.",
    logoColor: "#16a34a",
    services: [
      {
        id: "sw-biz-1",
        from: "Lahore",
        to: "Faisalabad",
        departureTime: "03:00 PM",
        arrivalTime: "05:00 PM",
        date: "2025-11-30",
        price: 1900,
        busType: "Business",
        seatsAvailable: 30
      },
      {
        id: "sw-eco-1",
        from: "Lahore",
        to: "Faisalabad",
        departureTime: "07:00 PM",
        arrivalTime: "09:15 PM",
        date: "2025-11-30",
        price: 1500,
        busType: "Economy",
        seatsAvailable: 38
      },
      {
        id: "sw-eco-2",
        from: "Rawalpindi",
        to: "Peshawar",
        departureTime: "09:00 AM",
        arrivalTime: "12:00 PM",
        date: "2025-11-30",
        price: 1400,
        busType: "Economy",
        seatsAvailable: 32
      }
    ]
  },
  {
    id: 3,
    name: "Daewoo Express",
    category: "Executive & VIP",
    rating: 4.6,
    description:
      "Executive and VIP coaches with attentive service, onboard entertainment and refreshments.",
    logoColor: "#f97316",
    services: [
      {
        id: "dx-vip-1",
        from: "Lahore",
        to: "Karachi",
        departureTime: "06:00 PM",
        arrivalTime: "08:00 AM",
        date: "2025-11-30",
        price: 5500,
        busType: "VIP",
        seatsAvailable: 20
      },
      {
        id: "dx-exec-1",
        from: "Multan",
        to: "Lahore",
        departureTime: "07:00 AM",
        arrivalTime: "11:00 AM",
        date: "2025-11-30",
        price: 2200,
        busType: "Executive",
        seatsAvailable: 28
      },
      {
        id: "dx-biz-1",
        from: "Islamabad",
        to: "Lahore",
        departureTime: "09:00 AM",
        arrivalTime: "01:30 PM",
        date: "2025-11-30",
        price: 2600,
        busType: "Business",
        seatsAvailable: 24
      }
    ]
  }
];


