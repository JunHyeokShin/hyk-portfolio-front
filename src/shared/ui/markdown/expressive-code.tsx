import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import Script from "next/script";
import rehypeExpressiveCode, {
  createRenderer,
  definePlugin,
  type RehypeExpressiveCodeOptions,
  type RehypeExpressiveCodeRenderer,
} from "rehype-expressive-code";

const options: RehypeExpressiveCodeOptions = {
  themes: ["github-dark"],
  plugins: [
    pluginCopyButtonStyles(),
    pluginCollapsibleSections(),
    pluginCollapsibleSectionsIcon(),
    pluginLineNumbers(),
  ],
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

export const expressiveCode: [typeof rehypeExpressiveCode, RehypeExpressiveCodeOptions] = [
  rehypeExpressiveCode,
  options,
];

export async function ExpressiveCodeScript() {
  const { jsModules } = await getRenderer();
  if (jsModules.length === 0) return null;
  return <Script id="expressive-code">{jsModules.join("\n")}</Script>;
}

let rendererPromise: Promise<RehypeExpressiveCodeRenderer> | undefined;

function getRenderer() {
  rendererPromise ??= createRenderer(options);
  return rendererPromise;
}

function pluginCopyButtonStyles() {
  return definePlugin({
    name: "copy-button-styles",
    baseStyles: `
      .frame {
        --copy-button-size: calc(var(--text-base) * 2);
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
        transition: color 0.2s ease, opacity 0.2s ease;
      }

      .copy button:hover {
        color: lch(85 0 0);
      }

      .copy button:active {
        color: lch(95 0 0);
        transition: none;
      }

      .copy button::after {
        margin: calc(var(--copy-button-size) / 4);
      }

      :nth-child(1 of .ec-line) .code {
        padding-inline-end: calc(var(--copy-button-size) + var(--ec-codePadInl));
      }
    `,
  });
}

function pluginCollapsibleSectionsIcon() {
  return definePlugin({
    name: "collapsible-sections-icon",
    baseStyles: `
      .ec-section summary .code {
        display: flex;
        align-items: center;
      }

      .ec-section summary .expand,
      .ec-section summary .collapse {
        width: var(--text-sm);
        height: var(--text-sm);
      }
    `,
  });
}
