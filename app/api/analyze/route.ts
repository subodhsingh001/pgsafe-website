import { allowAnalysis } from "../../../lib/rate-limit.mjs";
import { NextResponse } from "next/server";
import {
  mkdtemp,
  writeFile,
  rm,
  access,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFile } from "node:child_process";

export const runtime = "nodejs";
export const maxDuration = 15;

let active = 0;

const headers = {
  "Cache-Control": "no-store",
};

function fail(error: string, status: number) {
  return NextResponse.json(
    { error },
    { status, headers }
  );
}

export async function POST(req: Request) {
  if (active >= 2) {
    return fail(
      "Analyzer busy. Try again shortly.",
      429
    );
  }

  active++;

  let dir: string | undefined;

  try {
    const reader = req.body?.getReader();

    if (!reader) {
      return fail("Missing request body.", 400);
    }

    let size = 0;
    const chunks: Uint8Array[] = [];

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      size += value.length;

      if (size > 70000) {
        await reader.cancel();
        return fail("Request too large.", 413);
      }

      chunks.push(value);
    }

    let data;

    try {
      data = JSON.parse(
        Buffer.concat(chunks).toString("utf8")
      );
    } catch {
      return fail("Invalid JSON.", 400);
    }

    if (
      !data ||
      typeof data.sql !== "string" ||
      !data.sql.trim() ||
      data.sql.length > 16000 ||
      !["14", "15", "16", "17", "18"].includes(
        data.version
      )
    ) {
      return fail(
        "Provide SQL up to 16000 characters and PostgreSQL 14–18.",
        400
      );
    }

    if (!(await allowAnalysis())) {
      return fail("Shared analyzer quota reached. Try again next minute.", 429);
    }

    // Locate the installed CLI without createRequire.
    const cli = join(
      process.cwd(),
      "node_modules",
      "pgsafe",
      "bin",
      "cli.js"
    );

    await access(cli);

    dir = await mkdtemp(
      join(tmpdir(), "pgsafe-web-")
    );

    const file = join(dir, "migration.sql");

    await writeFile(file, data.sql, "utf8");

    const result = await new Promise<{
      code: number;
      stdout: string;
    }>((resolve, reject) => {
      execFile(
        process.execPath,
        [
          "--max-old-space-size=128",
          cli,
          file,
          "--format",
          "json",
          "--advisor",
          "--postgres-version",
          data.version,
          "--fail-on",
          "none",
        ],
        {
          cwd: dir,
          timeout: 7000,
          maxBuffer: 1024 * 1024,
          windowsHide: true,
          env: {
  		NODE_ENV: "production",
  		PATH: process.env.PATH || "",
  		SystemRoot:
    			process.env.SystemRoot || "",
  			TEMP: tmpdir(),
  			TMP: tmpdir(),
  			NO_COLOR: "1",
		},
        },
        (err, stdout) => {
          if (
            err &&
            typeof err.code !== "number"
          ) {
            reject(err);
            return;
          }

          resolve({
            code: err ? Number(err.code) : 0,
            stdout,
          });
        }
      );
    });

    if (result.code !== 0) {
      return fail(
        "SQL could not be analyzed. Check syntax and supported statements.",
        422
      );
    }

    const report = JSON.parse(result.stdout);

    if (!Array.isArray(report.findings)) {
      throw new Error("Invalid PGSAFE report.");
    }

    return NextResponse.json(
      {
        tool: "pgsafe",
        version: "3.0.0",
        postgresVersion: data.version,
        findings: report.findings.map(
          (f: Record<string, unknown>) => ({
            ...f,
            file: "migration.sql",
          })
        ),
      },
      { headers }
    );
  } catch (error) {
    console.error(
      "[PGSAFE Analyzer]",
      error instanceof Error
        ? error.name
        : "Unknown error"
    );

    return fail(
      "Analyzer unavailable. Try the local CLI.",
      503
    );
  } finally {
    if (dir) {
      await rm(dir, {
        recursive: true,
        force: true,
      }).catch(() => {});
    }

    active--;
  }
}