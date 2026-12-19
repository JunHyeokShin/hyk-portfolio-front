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
  plugins: [pluginCopyButtonSize(), pluginCollapsibleSections(), pluginCollapsibleSectionsIcon(), pluginLineNumbers()],
  customCreateRenderer: async () => ({ ...(await getRenderer()), jsModules: [] }),
  styleOverrides: {
    borderRadius: "calc(var(--text-base) * 0.25)",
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

function pluginCopyButtonSize() {
  return definePlugin({
    name: "copy-button-size",
    baseStyles: `
      .frame {
        --copy-button-size: calc(var(--text-sm) * 2);
      }

      .copy button {
        width: var(--copy-button-size);
        height: var(--copy-button-size);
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
