import { AnnouncementBar } from "@/components/custom/announcement-bar/announcement-bar";

export default function Page() {
  return (
    <AnnouncementBar
      message="New: pricing tables and feature grids."
      link={{ label: "See what's new", href: "#changelog" }}
      dismissible
    />
  );
}
