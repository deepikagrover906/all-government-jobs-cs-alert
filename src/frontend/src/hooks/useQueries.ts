import { useQuery } from "@tanstack/react-query";
import type { Announcement, Category, JobAlert } from "../backend.d";
import { useActor } from "./useActor";

export function useJobAlerts() {
  const { actor, isFetching } = useActor();
  return useQuery<JobAlert[]>({
    queryKey: ["jobAlerts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getJobAlerts();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useJobAlertsByCategory(category: Category) {
  const { actor, isFetching } = useActor();
  return useQuery<JobAlert[]>({
    queryKey: ["jobAlerts", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getJobAlertsByCategory(category);
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useAnnouncements() {
  const { actor, isFetching } = useActor();
  return useQuery<Announcement[]>({
    queryKey: ["announcements"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAnnouncements();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}
