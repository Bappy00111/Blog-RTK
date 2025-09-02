import { useParams } from "react-router-dom";
import { useGetVideoQuery } from "../../features/api/apiSlice";
import Description from "../video/Description";
import Player from "../video/Player";
import RelatedVideos from "../video/related/RelatedVideos";
import VideoLoader from "../ui/loaders/VideoLoader";
import Error from "../ui/Error";

export default function Video() {
  let { videoId } = useParams();
  const { data: video, isError, isLoading } = useGetVideoQuery(videoId);
  // console.log("video", video.thumbnail);

  let content = null;

  if (isLoading) {
    content = <VideoLoader />;
  }

  if (!isLoading && isError) {
    content = <Error message="There is an error" />;
  }

  if (!isLoading && !isError && video?.id) {
    content = (
      <>
        <Player link={video.link} />
        <Description vadeo={video} />
      </>
    );
  }

  return (
    <section className="pt-6 pb-20 min-h-[calc(100vh_-_157px)]">
      <div className="mx-auto max-w-7xl px-2 pb-20 min-h-[400px]">
        <div className="grid grid-cols-3 gap-2 lg:gap-8">
          <div className="col-span-full w-full space-y-8 lg:col-span-2">
            {content}
          </div>
          {video?.id && <RelatedVideos id={video?.id} title={video?.title} />}
        </div>
      </div>
    </section>
  );
}
