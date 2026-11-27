import { spawn } from "node:child_process"
import { fileURLToPath } from "node:url"

const port = process.env.PORT || "3000"
const hostname = process.env.FIGMA_DEV_SERVER_HOST || "0.0.0.0"
const nextCli = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url))

const child = spawn(
  process.execPath,
  [nextCli, "dev", "--port", port, "--hostname", hostname],
  {
    env: { ...process.env, NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --no-deprecation`.trim() },
    stdio: "inherit",
  },
)

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal)
  process.exit(code ?? 1)
})
