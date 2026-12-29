import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { DOMAIN as SITE_URL } from "../../utils/domain";

export default function RouteCanonical() {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "";
  const url = `${SITE_URL}${path || "/"}`;

  return (
    <Helmet>
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
}
