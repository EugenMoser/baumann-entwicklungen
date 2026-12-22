import Document, { Head, Html, Main, NextScript } from "next/document";
import { ServerStyleSheet } from "styled-components";

export default class MyDocument extends Document {
  /**
   * Writes the styled-components CSS into the static HTML. Without it the page
   * is unstyled until JavaScript has run, and then jumps into place.
   */
  static async getInitialProps(ctx) {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: [initialProps.styles, sheet.getStyleElement()],
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    return (
      <Html lang="de">
        <Head>
          {/* Globale Meta-Tags für alle Seiten */}
          <meta
            name="author"
            content="Tilo Baumann Spritzgussteile e.K."
          />
          <meta
            name="geo.region"
            content="DE-BY"
          />
          <meta
            name="geo.placename"
            content="Gestratz"
          />
          <meta
            property="og:locale"
            content="de_DE"
          />
          <link
            rel="icon"
            href="/favicon.ico"
            sizes="16x16 32x32 48x48"
          />
          <link
            rel="icon"
            type="image/png"
            href="/favicon-96x96.png"
            sizes="96x96"
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
