import { profile } from "@/data/profile";

/** Small status pill. Hidden when profile.availability is empty. */
export function Availability() {
  if (!profile.availability) return null;
  return <p className="availability">{profile.availability}</p>;
}
