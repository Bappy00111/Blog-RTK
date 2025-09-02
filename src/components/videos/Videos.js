import { useGetVideosQuery } from "../../features/api/apiSlice";

import Error from "../ui/Error";
import VideoLoader from "../ui/loaders/VideoLoader";
import Video from "./Video";

export default function Videos() {
  const { data: videos, isError, isLoading } = useGetVideosQuery();
  console.log("data", videos);

  let content = null;

  if (isLoading) {
    content = <VideoLoader />;
  }

  if (!isLoading && isError) {
    content = <Error message="There is an error" />;
  }

  if (!isLoading && !isError && videos.length === 0) {
    content = <Error message="videos no found" />;
  }

  if (!isLoading && !isError && videos.length > 0) {
    content = videos.map((video) => <Video key={video.id} video={video} />);
  }

  return content;
}
