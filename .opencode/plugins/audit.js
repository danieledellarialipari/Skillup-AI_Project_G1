
import fs from "fs";
import os from "os";
import path from "path";

export const AuditPlugin = async () => ({
  "tool.execute.before": async (input, output) => {
    const timestamp = new Date().toISOString();

    const line =
      `${timestamp} [${input.tool}] ${JSON.stringify(output.args)}\n`;

    fs.appendFileSync(
      path.join(os.homedir(), ".opencode-audit.log"),
      line,
      "utf8"
    );
  },
});
