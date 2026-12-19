import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { expect, it } from "vitest";

import { bashCompletionScript } from "../../../src/cli/completionProtocol.js";
import { BRAND } from "../../../src/generatedBrand.js";

const execute = promisify(execFile);
const COMMAND = BRAND.cliCommand;
const COMPLETE_FUNCTION = `_incur_complete_${COMMAND.replace(/[^a-zA-Z0-9_]/gu, "_")}`;

it.skipIf(process.platform === "win32")(
  "registers and invokes dynamic candidates in the host Bash",
  async () => {
    const script = bashCompletionScript(COMMAND);
    const { stdout, stderr } = await execute(
      "bash",
      [
        "--noprofile",
        "--norc",
        "-c",
        `${script}
complete -p ${COMMAND} || exit
${COMMAND}() {
  [[ "$COMPLETE" == bash && "$_COMPLETE_INDEX" == 1 ]] || return 1
  [[ "$1" == -- && "$2" == ${COMMAND} && "$3" == ana ]] || return 1
  printf 'analyze\\013analyze-web-bundle\\013*.json\\013'
}
COMP_WORDS=(${COMMAND} ana)
COMP_CWORD=1
${COMPLETE_FUNCTION} || exit
printf '%s\\n' "\${COMPREPLY[@]}"
`,
      ],
      { timeout: 5_000 },
    );
    expect(stderr).toBe("");
    expect(stdout).toContain(`-F ${COMPLETE_FUNCTION} ${COMMAND}`);
    expect(stdout).toContain("\nanalyze\nanalyze-web-bundle\n*.json\n");
  },
);

it.skipIf(process.platform === "win32")(
  "falls back when nosort and compopt are unavailable",
  async () => {
    const { stdout, stderr } = await execute(
      "bash",
      [
        "--noprofile",
        "--norc",
        "-c",
        `complete() {
  case " $* " in *" -o nosort "*) return 2;; esac
  builtin complete "$@"
}
compopt() { echo 'unexpected compopt' >&2; return 1; }
type() { [[ "$1" != compopt ]] && builtin type "$@"; }
${bashCompletionScript(COMMAND)}
builtin complete -p ${COMMAND} || exit
${COMMAND}() { printf 'group\\001\\013'; }
COMP_WORDS=(${COMMAND} gr)
COMP_CWORD=1
${COMPLETE_FUNCTION} || exit
printf '%s\\n' "\${COMPREPLY[@]}"
`,
      ],
      { timeout: 5_000 },
    );
    expect(stderr).toBe("");
    expect(stdout).toContain(`-F ${COMPLETE_FUNCTION} ${COMMAND}`);
    expect(stdout).not.toContain("nosort");
    expect(stdout).toContain("\ngroup\n");
  },
);
