const withNormalizedVideoInfo = (WrappedComponent) => {
  return function EnhancedVideoCard({ info, ...props }) {
    const { id, snippet = {}, statistics = {} } = info || {};
    const videoId = typeof id === "string" ? id : id?.videoId;

    const normalizedInfo = {
      id: videoId,
      snippet,
      statistics,
    };

    return <WrappedComponent info={normalizedInfo} {...props} />;
  };
};
export default withNormalizedVideoInfo;
