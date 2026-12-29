import { AnnouncementBarMotion } from "@/components/custom/announcement-bar/announcement-bar-motion";

export default function Page() {
  return (
    <AnnouncementBarMotion
      message="New: pricing tables and feature grids."
      link={{ label: "See what's new", href: "#changelog" }}
      dismissible
    />
  );
}
