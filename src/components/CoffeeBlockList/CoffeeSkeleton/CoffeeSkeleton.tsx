import ContentLoader from "react-content-loader";

export const CoffeeSkeleton = () => (
  <ContentLoader
    speed={2}
    width={280}
    height={451}
    viewBox="0 0 280 451"
    backgroundColor="#f3f3f3"
    foregroundColor="#ecebeb"
  >
    <rect x="10" y="3" rx="10" ry="10" width="220" height="220" />
    <rect x="0" y="239" rx="10" ry="10" width="240" height="23" />
    <rect x="0" y="280" rx="10" ry="10" width="240" height="88" />
    <rect x="6" y="387" rx="10" ry="10" width="60" height="30" />
    <rect x="107" y="387" rx="10" ry="10" width="130" height="30" />
  </ContentLoader>
);
