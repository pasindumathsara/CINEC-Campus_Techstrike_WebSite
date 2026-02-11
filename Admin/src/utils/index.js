import { Home, Settings, Users, User, CalendarRange, Plus, SquarePen, MessageSquare, Trophy } from "lucide-react";

export const sidebarItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: Home,
    active: true,
  },
  {
    id: "users",
    label: "Users",
    icon: Users,
    active: false,
  },
  {
    id: "events",
    label: "Events",
    icon: CalendarRange,
    active: false,
  },
  {
    id: "applications",
    label: "Applications",
    icon: User,
    active: false,
  },
  {
    id: "announcement",
    label: "Announcement",
    icon: SquarePen,
    active: false,
  },
  {
    id: "messages",
    label: "Messages",
    icon: MessageSquare,
    active: false,
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    active: false,
  },
  {
    id: "Sub_Pillars",
    label: "Sub_Pillars",
    icon: Settings,
    active: false,
  },
  {
    id: "Board_Members",
    label: "Board_Members",
    icon: Settings,
    active: false,
  },
];

export const eventItems = [
  {
    id: "event1",
    image: "https://images.unsplash.com/photo-1747134392471-831ea9a48e1e?q=80&w=2000&auto=format&fit=crop",
    title: "Event 1",
    description: "Description for Event 1",
    date: "2023-10-01",
    time: "10:00 AM",
    location: "Location 1",
  },
  {
    id: "event2",
    image: "https://images.unsplash.com/photo-1747134392471-831ea9a48e1e?q=80&w=2000&auto=format&fit=crop",
    title: "Event 2",
    description: "Description for Event 2",
    date: "2023-10-02",
    time: "2:00 PM",
    location: "Location 2",
  },
  {
    id: "event3",
    image: "https://images.unsplash.com/photo-1747134392471-831ea9a48e1e?q=80&w=2000&auto=format&fit=crop",
    title: "Event 3",
    description: "Description for Event 3",
    date: "2023-10-03",
    time: "1:00 PM",
    location: "Location 3",
  },
  {
    id: "event4",
    image: "https://images.unsplash.com/photo-1747134392471-831ea9a48e1e?q=80&w=2000&auto=format&fit=crop",
    title: "Event 4",
    description: "Description for Event 4",
    date: "2023-10-04",
    time: "3:00 PM",
    location: "Location 4",
  },
  {
    id: "event5",
    image: "https://images.unsplash.com/photo-1747134392471-831ea9a48e1e?q=80&w=2000&auto=format&fit=crop",
    title: "Event 5",
    description: "Description for Event 5",
    date: "2023-10-05",
    time: "4:00 PM",
    location: "Location 5",
  },
];

export const FloatingActionIcons = (setSelectedSection, setViewMode, setEditMode) => [
  {
    icon: Plus,
    onClick: () => setSelectedSection("add-events"),
    delay: 0.05,
    bottom: "bottom-12",
  },
  {
    icon: SquarePen,
    onClick: () => {
      setSelectedSection("events");
      setViewMode("list");
      setEditMode(true);
    },
    delay: 0.1,
    bottom: "bottom-24",
  },
  {
    icon: Trophy,
    onClick: () => setSelectedSection("add-achievement"),
    delay: 0.15,
    bottom: "bottom-36",
  },
];
