import { useTheme } from "../Context/ThemeContext"; // your theme hook
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const VideoCardSkeleton = () => {
    const {theme} = useTheme();


  return (
    <SkeletonTheme baseColor={theme==="dark" ? "#202020" : "#e0e0e0"}
      highlightColor={theme === "dark" ? "#444" : "#f5f5f5"}>
    <div className="w-[300px] p-2">
      <Skeleton height={180} borderRadius={10} />
      <Skeleton height={20} width={`80%`} style={{ marginTop: "10px" }} />
      <Skeleton height={18} width={`60%`} />
    </div>
    </SkeletonTheme>
  );
};

export default VideoCardSkeleton;
