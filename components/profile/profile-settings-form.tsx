"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { customSchoolId, sccSchool } from "@/content/schools";
import { useSchool } from "@/hooks/use-school";
import { createClient } from "@/lib/supabase/client";

const inputClassName =
  "border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring focus-visible:ring-offset-background mt-1.5 h-10 w-full rounded-xl border px-3 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none";

export function ProfileSettingsForm({
  initialDisplayName,
  initialSchool,
  initialPlace,
}: {
  initialDisplayName: string;
  initialSchool: string;
  initialPlace: string;
}) {
  const router = useRouter();
  const { setSchool } = useSchool();
  const [displayName, setDisplayName] = useState(initialDisplayName);
  const [school, setSchoolName] = useState(initialSchool);
  const [place, setPlace] = useState(initialPlace);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("Your session expired. Log in again.");
      setLoading(false);
      return;
    }

    const nextName = displayName.trim();
    const nextSchool = school.trim();
    const nextPlace = place.trim();

    const { error: updateError } = await supabase.from("profiles").upsert({
      id: user.id,
      display_name: nextName || null,
      school_name: nextSchool || null,
      school_place: nextPlace || null,
    });

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
      return;
    }

    if (nextSchool && nextPlace) {
      setSchool(
        nextSchool.toLowerCase() === sccSchool.name.toLowerCase()
          ? { ...sccSchool }
          : {
              id: customSchoolId,
              name: nextSchool,
              place: nextPlace,
              edition: "general",
            },
      );
    }

    setMessage("Profile updated.");
    setLoading(false);
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-border bg-card rounded-3xl border p-6 shadow-sm"
    >
      <h2 className="font-serif text-xl font-semibold">Profile details</h2>
      <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
        This is what appears on your profile. Your email comes from your sign-in and
        cannot be changed here.
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="profile-name" className="text-xs font-medium">
            Display name
          </label>
          <input
            id="profile-name"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            maxLength={80}
            autoComplete="name"
            placeholder="e.g., Juan Dela Cruz"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="profile-school" className="text-xs font-medium">
            School
          </label>
          <input
            id="profile-school"
            value={school}
            onChange={(event) => setSchoolName(event.target.value)}
            maxLength={120}
            autoComplete="organization"
            placeholder="e.g., Saint Columban College"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="profile-place" className="text-xs font-medium">
            City / place
          </label>
          <input
            id="profile-place"
            value={place}
            onChange={(event) => setPlace(event.target.value)}
            maxLength={80}
            autoComplete="address-level2"
            placeholder="e.g., Pagadian City"
            className={inputClassName}
          />
        </div>
      </div>

      {error ? (
        <p role="alert" className="text-destructive mt-3 text-sm">
          {error}
        </p>
      ) : null}
      {message ? (
        <p role="status" className="text-primary mt-3 text-sm">
          {message}
        </p>
      ) : null}

      <Button type="submit" disabled={loading} className="mt-5 rounded-full">
        {loading ? "Saving..." : "Save profile"}
      </Button>
    </form>
  );
}
