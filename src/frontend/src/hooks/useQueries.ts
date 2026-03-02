import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  LoveLetter,
  PhotoSlot,
  PhotoboothStrip,
  SiteMetadata,
} from "../backend";
import { useActor } from "./useActor";

// ========================
// Query hooks
// ========================

export function useGetSiteMetadata() {
  const { actor, isFetching } = useActor();
  return useQuery<SiteMetadata>({
    queryKey: ["siteMetadata"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getSiteMetadata();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetLoveLetter() {
  const { actor, isFetching } = useActor();
  return useQuery<LoveLetter>({
    queryKey: ["loveLetter"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getLoveLetter();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllPhotoboothStrips() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<PhotoboothStrip>>({
    queryKey: ["photoboothStrips"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getAllPhotoboothStrips();
    },
    enabled: !!actor && !isFetching,
  });
}

// ========================
// Mutation hooks
// ========================

export function useUpdateLoveLetter() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (newLetter: LoveLetter) => {
      if (!actor) throw new Error("No actor");
      await actor.updateLoveLetter(newLetter);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["loveLetter"] });
    },
  });
}

export function useUpdateSiteMetadata() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (newMetadata: SiteMetadata) => {
      if (!actor) throw new Error("No actor");
      await actor.updateSiteMetadata(newMetadata);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["siteMetadata"] });
    },
  });
}

export function useAddPhotoboothStrip() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (strip: PhotoboothStrip) => {
      if (!actor) throw new Error("No actor");
      await actor.addPhotoboothStrip(strip);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoboothStrips"] });
    },
  });
}

export function useDeletePhotoboothStrip() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (index: bigint) => {
      if (!actor) throw new Error("No actor");
      await actor.deletePhotoboothStrip(index);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoboothStrips"] });
    },
  });
}

export function useUpdatePhotoSlot() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      stripIndex,
      photoIndex,
      newSlot,
    }: {
      stripIndex: bigint;
      photoIndex: bigint;
      newSlot: PhotoSlot;
    }) => {
      if (!actor) throw new Error("No actor");
      await actor.updatePhotoSlot(stripIndex, photoIndex, newSlot);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoboothStrips"] });
    },
  });
}
