import { parseMedia } from "@remotion/media-parser";

// Returns the duration of an audio file in seconds. Used by calculateMetadata
// to size the composition to the generated voiceover. `src` should be a
// staticFile() URL or absolute path.
export const getAudioDuration = async (src: string): Promise<number> => {
  const { durationInSeconds } = await parseMedia({
    src,
    fields: { durationInSeconds: true },
  });
  if (durationInSeconds == null) {
    throw new Error(`Could not read duration for ${src}`);
  }
  return durationInSeconds;
};
