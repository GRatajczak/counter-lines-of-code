import Document, { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";
export default class MyDocument extends Document {
    render() {
        return (
            <Html lang="pl">
                <Head>
                    <meta
                        name="facebook-domain-verification"
                        content="kd7o0g16of59o1t7t446slyokduo3e"
                    />
                    <link
                        rel="stylesheet"
                        href="https://sandbox-easy-geowidget-sdk.easypack24.net/inpost-geowidget.css"
                    />
                    <script
                        src="https://sandbox-easy-geowidget-sdk.easypack24.net/inpost-geowidget.js"
                        defer
                    ></script>
                </Head>
                <body>
                    <Main />
                    <NextScript />
                    <div id="modal-root"></div>
                </body>
            </Html>
        );
    }
}
