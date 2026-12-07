/**
 * Workaround for Next.js App Router bug:
 * "Rendered more hooks than during the previous render" inside Router/useMemo.
 *
 * Splits `useActionQueue` into its own component so incomplete recovery renders
 * cannot leave the Router fiber with a truncated hook list.
 *
 * See: https://github.com/vercel/next.js/issues/63121
 */
const fs = require("fs");
const path = require("path");

const target = path.join(
  __dirname,
  "..",
  "node_modules",
  "next",
  "dist",
  "client",
  "components",
  "app-router.js"
);

if (!fs.existsSync(target)) {
  console.warn("[patch-next-app-router] app-router.js not found, skipping");
  process.exit(0);
}

const source = fs.readFileSync(target, "utf8");

if (source.includes("function RouterContent(")) {
  console.log("[patch-next-app-router] already applied");
  process.exit(0);
}

const needle = `function Router(param) {
    let { actionQueue, assetPrefix, globalError } = param;
    const state = (0, _useactionqueue.useActionQueue)(actionQueue);
    const { canonicalUrl } = state;`;

const replacement = `function Router(param) {
    let { actionQueue, assetPrefix, globalError } = param;
    const state = (0, _useactionqueue.useActionQueue)(actionQueue);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(RouterContent, {
        state: state,
        assetPrefix: assetPrefix,
        globalError: globalError
    });
}
function RouterContent(param) {
    let { state, assetPrefix, globalError } = param;
    const { canonicalUrl } = state;`;

if (!source.includes(needle)) {
  console.warn(
    "[patch-next-app-router] unexpected Next.js app-router.js shape; skip patch"
  );
  process.exit(0);
}

fs.writeFileSync(target, source.replace(needle, replacement), "utf8");
console.log("[patch-next-app-router] patched", target);
