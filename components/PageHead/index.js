import Head from "next/head";

import { baseUrl } from "../../helpers/constants";
import { strings } from "../../helpers/strings";

/** Meta tags for the plain text pages (imprint, privacy, quality). */
export default function PageHead({ title, description, path }) {
  const url = `${baseUrl}${path}`;
  const logoUrl = `${baseUrl}/images/baumann_logo_optimiert.png`;

  return (
    <Head>
      <title>{title}</title>
      <meta
        name="description"
        content={description}
      />
      <link
        rel="canonical"
        href={url}
      />
      <meta
        name="robots"
        content="index, follow"
      />

      <meta
        property="og:type"
        content="website"
      />
      <meta
        property="og:url"
        content={url}
      />
      <meta
        property="og:title"
        content={title}
      />
      <meta
        property="og:description"
        content={description}
      />
      <meta
        property="og:site_name"
        content={strings.brandName}
      />
      <meta
        property="og:image"
        content={logoUrl}
      />

      <meta
        name="twitter:card"
        content="summary"
      />
    </Head>
  );
}
