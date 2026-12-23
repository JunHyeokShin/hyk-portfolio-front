import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import Script from "next/script";
import rehypeExpressiveCode, {
  createRenderer,
  definePlugin,
  type RehypeExpressiveCodeOptions,
} from "rehype-expressive-code";

const options: RehypeExpressiveCodeOptions = {
  themes: ["github-dark"],
  plugins: [pluginCollapsibleSections(), pluginLineNumbers(), pluginCustomStyles()],
  customCreateRenderer: async () => ({ ...(await getRenderer()), jsModules: [] }),
  styleOverrides: {
    borderRadius: "var(--radius-sm)",
    borderWidth: "0",
    codeFontFamily: "var(--font-mono)",
    codeFontSize: "var(--text-sm)",
    codeFontWeight: "200",
    codeLineHeight: "1.5",
    codePaddingBlock: "1em",
    codePaddingInline: "1em",
    gutterBorderWidth: "1px",
    uiFontFamily: "var(--font-sans)",
    uiFontSize: "var(--text-sm)",
    uiFontWeight: "300",
    uiLineHeight: "1.5",
    uiPaddingBlock: "0.25em",
    uiPaddingInline: "1em",
    frames: {
      frameBoxShadowCssValue: "none",
      inlineButtonBackground: "transparent",
      inlineButtonForeground: "currentColor",
    },
    textMarkers: {
      lineMarkerAccentWidth: "1px",
      lineMarkerLabelPaddingInline: "0.2em",
      lineDiffIndicatorMarginLeft: "0.2em",
      inlineMarkerBorderWidth: "1px",
      inlineMarkerBorderRadius: "0.3em",
      inlineMarkerPadding: "0.1em",
    },
    collapsibleSections: {
      closedPaddingBlock: "0",
    },
  },
};

export const expressiveCode: [typeof rehypeExpressiveCode, typeof options] = [rehypeExpressiveCode, options];

export async function ExpressiveCodeScript() {
  const { jsModules } = await getRenderer();
  return <Script id="expressive-code">{jsModules.join("\n")}</Script>;
}

let renderer: ReturnType<typeof createRenderer> | undefined;

function getRenderer() {
  return (renderer ??= createRenderer(options));
}

function pluginCustomStyles() {
  return definePlugin({
    name: "custom-styles",
    baseStyles: `
      .frame {
        --copy-button-size: calc(var(--ec-codeFontSize) * 2);

        display: grid;
        grid-template-columns: minmax(0, 1fr);
      }

      pre,
      .copy {
        grid-row: 2;
      }

      .copy {
        --copy-button-inset: calc(
          var(--ec-codePadBlk) + (var(--ec-codeFontSize) * var(--ec-codeLineHt) - var(--copy-button-size)) / 2
        );

        inset-block-start: var(--copy-button-inset);
        inset-inline-end: var(--copy-button-inset);
        font-size: var(--ec-codeFontSize);
      }

      .copy [aria-live] {
        align-self: center;
      }

      .copy button {
        width: var(--copy-button-size);
        height: var(--copy-button-size);
        color: lch(55 0 0);
        background: none;
        border-radius: var(--radius-sm);
        transition: none;
      }

      @media (prefers-reduced-motion: no-preference) {
        .copy button {
          transition:
            color 0.2s ease,
            opacity 0.2s ease;
        }
      }

      @media (hover: hover) {
        .copy button:hover {
          color: lch(85 0 0);
        }
      }

      .copy button:active {
        color: lch(95 0 0);
        transition: none;
      }

      @media (hover: none) {
        .copy button {
          opacity: 1;
        }
      }

      .frame:hover .copy button:not(:hover),
      .frame:focus-within :focus-visible ~ .copy button:not(:hover),
      .frame .copy .feedback.show ~ button:not(:hover) {
        opacity: 1;
      }

      .copy button::after {
        margin: calc(var(--copy-button-size) / 4);
      }

      :nth-child(1 of .ec-line) .code {
        padding-inline-end: calc(var(--copy-button-size) + var(--ec-codePadInl));
      }

      .ec-section summary .code {
        display: flex;
        align-items: center;
      }

      .ec-section summary .expand,
      .ec-section summary .collapse {
        width: var(--ec-codeFontSize);
        height: var(--ec-codeFontSize);
      }
    `,
  });
}
