# Downloads

OSLANG is distributed as two separate products: the **interpreter/runtime** and the **VS Code/VSCodium extension**. They are developed and released independently.

## OSLANG Interpreter / Runtime

### Status

<div class="callout callout-danger">
<p><strong>Not yet available — no official runtime download has been published.</strong></p>
<p>The <code>osb.oslang</code> repository is at version <strong>0.8.0</strong> (codename "Olorun"), but <code>release: false</code>. <code>OSLANG.EXE</code> does not exist yet, and <code>.OSL</code> dispatch is not implemented. No Windows or Linux interpreter artifacts have been published.</p>
</div>

When official interpreter/runtime artifacts are published, this page will list:

| Field | Description |
|---|---|
| Version | Language/runtime version (e.g. 0.8.0). |
| Platform | Windows / Linux. |
| Artifact type | Installer, ZIP, or native executable. |
| Release notes | Link to release notes. |
| Checksums | SHA-256 for verification. |
| Installation instructions | How to install and run. |

Only links to **verified official release artifacts** will be published. Development binaries are never linked as stable releases.

## OSLANG VS Code / VSCodium Extension

### Status: v0.1.4 available

<div class="callout callout-ok">
<p><strong>Verified official artifact.</strong> The OSLANG extension <strong>0.1.4</strong> ("Context-Aware IntelliSense") is published on the <code>osb-foundation/oslang.vscode</code> GitHub release.</p>
</div>

| Field | Value |
|---|---|
| Extension version | 0.1.4 |
| Release name | OSLANG 0.1.4 — Context-Aware IntelliSense |
| Publisher | osb-foundation |
| VS Code engine | `^1.80.0` |
| Compatible with | Visual Studio Code and VSCodium |
| Asset | `oslang-0.1.4.vsix` (19,089 bytes) |
| SHA-256 | `80187bf28edd69265d2b7c2a1fcb5cd6aac166e58d7129deda16053360adaf25` |
| Download URL | <https://github.com/osb-foundation/oslang.vscode/releases/download/0.1.4/oslang-0.1.4.vsix> |
| Release page | <https://github.com/osb-foundation/oslang.vscode/releases/tag/0.1.4> |

The asset name, size, and SHA-256 digest were verified against the GitHub Release API for tag `0.1.4` (release id `459660108`, state `uploaded`, not a draft, not a prerelease).

### Installation

1. Download `oslang-0.1.4.vsix` from the link above.
2. Install it:

   ```bash
   # Visual Studio Code
   code --install-extension oslang-0.1.4.vsix

   # VSCodium
   codium --install-extension oslang-0.1.4.vsix --user-data-dir <profile-dir>
   ```

3. Alternatively, in VS Code: Extensions view → `...` → "Install from VSIX..." → select the file.

### Updating

To update, download the newer VSIX from the [release page](https://github.com/osb-foundation/oslang.vscode/releases) and install it over the existing extension (VS Code will prompt to replace), or uninstall and reinstall.

### What the extension provides

Syntax highlighting, editor configuration, and context-aware IntelliSense for OSLANG 0.8:
- Static autocomplete (keywords, types, standard-library functions, namespaces, snippets).
- Context-aware, scope-aware completion (variables, parameters, functions).
- Dot-triggered member completion (String, Array, MATH, DATE, TIME).
- Function signature assistance.

See the extension [README](https://github.com/osb-foundation/oslang.vscode#readme) for full details.

## Download state summary

| Product | Version | Status | Link |
|---|---|---|---|
| OSLANG Interpreter/Runtime | 0.8.0 (repo) | Not published | — |
| VS Code / VSCodium Extension | 0.1.4 | Published (verified) | [VSIX](https://github.com/osb-foundation/oslang.vscode/releases/download/0.1.4/oslang-0.1.4.vsix) |

## Maintenance

Download links and checksums are updated when the OSB Foundation publishes new official releases. This site does not host artifacts; it links to the official GitHub releases.
